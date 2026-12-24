// 同一台机器上所有检出共用的排队记录。新写的。
//
// 记录放在一个 SQLite 数据库里（Node 自带的 node:sqlite），每个正在排队或运行的命令占一行。
// 编号用 AUTOINCREMENT，只增不减、删掉后不会再用，所以编号小的就是先来的。
// 一行能开始运行的条件是：编号比它小、进程还在的行数少于同时运行的个数。
// 排在前面的行只会减少不会增加，所以两个进程不会同时认为自己拿到了同一个位置。
// 进程已经不在的行由任何一个进程删掉；几个进程同时删同一行也没有问题。
// 写数据库时的互斥由 SQLite 用文件锁完成，进程退出或机器重启后文件锁由系统释放。

import { DatabaseSync, type SQLOutputValue } from 'node:sqlite';
import { isSameProcess, type ProcessRef, runningProcesses } from './processes.ts';

export interface Ticket {
  readonly id: number;
  /** 排队脚本自己的进程。 */
  readonly owner: ProcessRef;
  /** 脚本启动的命令的进程。脚本被 kill -9 时命令还在跑，名额要等它结束才能给别人。 */
  readonly child: ProcessRef | undefined;
  readonly cwd: string;
  readonly command: string;
  readonly queuedAt: number;
  /** 拿到名额的时间；还在排队时是 undefined。 */
  readonly startedAt: number | undefined;
}

function toTicket(row: Record<string, SQLOutputValue>): Ticket {
  return {
    id: Number(row['id']),
    owner: { pid: Number(row['pid']), start: String(row['start']) },
    child:
      row['child_pid'] === null
        ? undefined
        : { pid: Number(row['child_pid']), start: String(row['child_start']) },
    cwd: String(row['cwd']),
    command: String(row['command']),
    queuedAt: Number(row['queued_at']),
    startedAt: row['started_at'] === null ? undefined : Number(row['started_at']),
  };
}

export class Queue {
  readonly #db: DatabaseSync;
  readonly #running: typeof runningProcesses;

  constructor(file: string, running = runningProcesses) {
    this.#running = running;
    // 别的进程正在写时最多等 30 秒。每次写入只改一行，30 秒是留给机器很忙时的余量。
    this.#db = new DatabaseSync(file, { timeout: 30_000 });
    this.#db.exec(`CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pid INTEGER NOT NULL, start TEXT NOT NULL,
      child_pid INTEGER, child_start TEXT,
      cwd TEXT NOT NULL, command TEXT NOT NULL,
      queued_at INTEGER NOT NULL, started_at INTEGER
    )`);
  }

  add(owner: ProcessRef, cwd: string, command: string): number {
    const result = this.#db
      .prepare('INSERT INTO tickets (pid, start, cwd, command, queued_at) VALUES (?, ?, ?, ?, ?)')
      .run(owner.pid, owner.start, cwd, command, Date.now());
    return Number(result.lastInsertRowid);
  }

  /**
   * 删掉进程已经不在的行，返回其余的行，按编号从小到大。
   * 查不出进程还在不在时一行也不删，全部返回。
   */
  live(): Ticket[] {
    const tickets = this.#db.prepare('SELECT * FROM tickets ORDER BY id').all().map(toTicket);
    const running = this.#running(
      tickets.flatMap(({ owner, child }) => (child ? [owner.pid, child.pid] : [owner.pid])),
    );
    if (running === undefined) {
      return tickets;
    }
    return tickets.filter((ticket) => {
      const alive =
        isSameProcess(running, ticket.owner) ||
        (ticket.child !== undefined && isSameProcess(running, ticket.child));
      if (!alive) {
        // 带上 child_pid 条件：读出这一行以后它又记下了命令进程的话，这次不删，下次按新内容判断。
        this.#db
          .prepare('DELETE FROM tickets WHERE id = ? AND child_pid IS ?')
          .run(ticket.id, ticket.child?.pid ?? null);
      }
      return alive;
    });
  }

  markStarted(id: number): void {
    this.#db.prepare('UPDATE tickets SET started_at = ? WHERE id = ?').run(Date.now(), id);
  }

  setChild(id: number, child: ProcessRef): void {
    this.#db
      .prepare('UPDATE tickets SET child_pid = ?, child_start = ? WHERE id = ?')
      .run(child.pid, child.start, id);
  }

  remove(id: number): void {
    this.#db.prepare('DELETE FROM tickets WHERE id = ?').run(id);
  }

  close(): void {
    this.#db.close();
  }
}

function duration(milliseconds: number): string {
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  return seconds < 60 ? `${seconds} 秒` : `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`;
}

export function describe(ticket: Ticket, now = Date.now()): string {
  const state =
    ticket.startedAt === undefined
      ? `已排队 ${duration(now - ticket.queuedAt)}`
      : `已运行 ${duration(now - ticket.startedAt)}`;
  return `${ticket.cwd}：${ticket.command}（进程 ${ticket.owner.pid}，${state}）`;
}
