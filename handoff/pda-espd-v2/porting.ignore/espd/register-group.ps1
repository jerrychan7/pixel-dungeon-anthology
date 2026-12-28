param([Parameter(Mandatory=$true)][string]$Queue,[Parameter(Mandatory=$true)][string]$Title,[switch]$Resume)
$ErrorActionPreference='Stop'
if($Queue -eq 'approved-03'){throw '此混合队列已废止，仅供历史追溯；请按 RESUME 使用同一机制的队列'}
$d='porting.ignore/espd'; $start=(Get-Date -Format yyyyMMdd-HHmmss); $g="$d/gate-$start-$Queue"; New-Item -ItemType Directory $g -ErrorAction Stop | Out-Null
function Run([string]$Log,[string]$Program,[string[]]$ArgList){
  if ((Get-Date) -ge [datetime]'2026-12-27T07:10:00'){throw '07:10 后不启动检查、提交或正常钩子；保留现场'}
  & $Program @ArgList *> "$g/$Log.log"
  if ($LASTEXITCODE -ne 0){ throw "$Log failed: $LASTEXITCODE" }
}
if ((git branch --show-current) -ne 'espd-pilot-v2' -or (!$Resume -and (git status --porcelain)) -or (git -C pd.ignore/espd rev-parse HEAD) -ne 'a370e2d785e630e8eeab4d96a7c5199d70431b6b' -or (git -C pd.ignore/espd status -uno --porcelain)) { throw 'baseline' }
$entries=@(Import-Csv -Delimiter '|' -Header id,source,hash,title,description -LiteralPath "$d/$Queue.txt"); if(!$entries.Count){throw 'empty'}
$priorLine=Get-Content -LiteralPath "$d/committed.log" -Encoding utf8 | Select-Object -Last 1
if($priorLine -notmatch ' ([0-9a-f]{40}) (\d+)/1004 (\d+)/12850'){throw 'missing prior formal coverage'}
$priorCommit=$Matches[1];$priorFiles=[int]$Matches[2];$priorMembers=[int]$Matches[3]; if((git rev-parse HEAD) -ne $priorCommit){throw 'HEAD differs from last audited commit; reconcile first'}
$allowed=@('docs/README.md')+@($entries|ForEach-Object {"docs/research/espd/$($_.id).md"}); foreach($line in @(git status --porcelain=v1 --untracked-files=all)){if($line.Length -lt 4 -or $line.Substring(3) -notin $allowed){throw "unexpected pre-existing work: $line"}}
$idx='docs/README.md';$body=[IO.File]::ReadAllText((Resolve-Path $idx));$needle='| [research/shared/variants.md]'; if(!$body.Contains($needle)){throw 'anchor'}
$files=@($idx); $summary=@(); $sources=@{}; $targets=@();
foreach($e in $entries){
  $id=$e.id; $src="$d/$($e.source)/$id.md"; $dest="docs/research/espd/$id.md"
  if($id -notmatch '^[a-z0-9-]+$' -or $files.Contains($dest) -or ((Get-FileHash $src).Hash -ne $e.hash) -or !$e.description -or $e.description.Contains('|')){throw "version $id"}
  Run "$id-single" node @("$d/tools/check.mjs",$src,"$d/full/$id/targets.txt")
  $row="| [research/espd/$id.md](research/espd/$id.md) | $($e.description) |"
  if(Test-Path $dest){if(!$Resume -or ((Get-FileHash $dest).Hash -ne $e.hash) -or !$body.Contains($row)){throw "existing $id"}}
  else {if($body.Contains("research/espd/$id.md")){throw 'index'}; $body=$body.Replace($needle,"$row`n$needle"); $sources[$dest]=$src}
  $files+=$dest; $summary+=$e.title; $targets+=[IO.File]::ReadAllLines((Resolve-Path "$d/full/$id/targets.txt"));
}
foreach($dest in $sources.Keys){Copy-Item $sources[$dest] $dest -ErrorAction Stop}; [IO.File]::WriteAllText((Resolve-Path $idx),$body)
Run 'strict' pnpm @('run','refs','--','--strict')
Run 'coverage' pnpm @('run','refs','--','coverage','--variant','espd','--json')
$cov=[IO.File]::ReadAllText((Resolve-Path "$g/coverage.log")); $result=$cov.Substring($cov.IndexOf('{'))|ConvertFrom-Json; $repo=$result.repos[0]; if($result.missing.Count -or $repo.total -ne 1004 -or $repo.members.total -ne 12850 -or $repo.members.unavailable -or $repo.members.excluded){throw 'coverage baseline'}
if($result.repos.Count -ne 1 -or $repo.repoKey -ne 'espd' -or $repo.covered -lt $priorFiles -or $repo.members.pointed -lt $priorMembers){throw 'formal coverage decreased or scope changed'}
foreach($f in $targets){if(($repo.uncovered -contains $f) -or ($repo.members.partial.file -contains $f)){throw "uncovered $f"}}
Run 'stage' git (@('add','--')+$files); Run 'check' git @('diff','--cached','--check'); Run 'diff' git @('diff','--cached','--stat');
if(Compare-Object -ReferenceObject ($files|Sort-Object) -DifferenceObject (@(git diff --cached --name-only)|Sort-Object)){throw 'staged paths'}
Run 'commit' git @('commit','-m',"docs(espd): $Title",'-m',"简单发芽需要按本变体源码核实以下机制，不能仅沿用原版结论。`n$($summary -join '；')，并逐份登记文档索引。`n仅补充移植前调研，不改变游戏行为。")
$commit=git rev-parse HEAD; foreach($e in $entries){$msg="$(Get-Date -Format HH:mm:ss) $($e.id) $commit $($repo.covered)/1004 $($repo.members.pointed)/12850，证据 gate-$start-$Queue，输入 $Queue.txt"; Add-Content "$d/committed.log" $msg; Write-Output $msg}
if(git status --porcelain){throw 'unexpected working changes'}
