// 对应 [SystemTime.java](/pd.ignore/original/PD-classes/com/watabou/utils/SystemTime.java#SystemTime,now,tick)。

export class SystemTime {
  public static now = 0;

  static tick(): void {
    SystemTime.now = Date.now();
  }
}
