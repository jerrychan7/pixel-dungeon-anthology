param([Parameter(Mandatory=$true)][string]$Queue)
$ErrorActionPreference='Stop'
$d='porting.ignore/espd'; $start=(Get-Date -Format yyyyMMdd-HHmmss); $g="$d/gate-$start"; New-Item -ItemType Directory $g | Out-Null
function Run([string]$Log,[string]$Program,[string[]]$ArgList){
  & $Program @ArgList *> "$g/$Log.log"
  if ($LASTEXITCODE -ne 0){ throw "$Log failed: $LASTEXITCODE" }
}
if ((git branch --show-current) -ne 'espd-pilot-v2' -or (git status --porcelain) -or (git -C pd.ignore/espd rev-parse HEAD) -ne 'a370e2d785e630e8eeab4d96a7c5199d70431b6b' -or (git -C pd.ignore/espd status -uno --porcelain)) { throw 'baseline' }
$entries=Import-Csv -Delimiter '|' -Header id,source,hash,title,description -LiteralPath "$d/$Queue.txt"
foreach($e in $entries){
  $id=$e.id; if((Get-Date) -gt [datetime]'2026-12-27T07:19:00'){throw 'time limit'}
  $src="$d/$($e.source)/$id.md"; $dest="docs/research/espd/$id.md"; $idx='docs/README.md'
  if($id -notmatch '^[a-z0-9-]+$' -or (Test-Path $dest) -or ((Get-FileHash $src).Hash -ne $e.hash)){throw "version $id"}
  Run "$id-single" node @("$d/tools/check.mjs",$src,"$d/full/$id/targets.txt")
  $row="| [research/espd/$id.md](research/espd/$id.md) | $($e.description) |"; $body=[IO.File]::ReadAllText((Resolve-Path $idx)); $needle='| [research/shared/variants.md]'; if(!$body.Contains($needle) -or $body.Contains("research/espd/$id.md")){throw 'index'}
  Copy-Item $src $dest -ErrorAction Stop; [IO.File]::WriteAllText((Resolve-Path $idx),$body.Replace($needle,"$row`n$needle"))
  Run "$id-strict" pnpm @('run','refs','--','--strict')
  Run "$id-coverage" pnpm @('run','refs','--','coverage','--variant','espd','--json')
  $cov=[IO.File]::ReadAllText((Resolve-Path "$g/$id-coverage.log")); $result=$cov.Substring($cov.IndexOf('{'))|ConvertFrom-Json; $repo=$result.repos[0]; if($result.missing.Count -or $repo.total -ne 1004 -or $repo.members.total -ne 12850 -or $repo.members.unavailable -or $repo.members.excluded){throw 'coverage baseline'}
  foreach($f in [IO.File]::ReadAllLines((Resolve-Path "$d/full/$id/targets.txt"))){if(($repo.uncovered -contains $f) -or ($repo.members.partial.file -contains $f)){throw "uncovered $f"}}
  Run "$id-stage" git @('add','--',$idx,$dest); Run "$id-check" git @('diff','--cached','--check'); Run "$id-diff" git @('diff','--cached','--stat');
  Run "$id-commit" git @('commit','-m',"docs(espd): $($e.title)",'-m',"简单发芽的执行路径需要按本变体源码核实，不能沿用原版结论。`n$($e.description)，并登记文档索引。`n仅补充移植前调研，不改变游戏行为。")
  $commit=git rev-parse HEAD; $msg="$(Get-Date -Format HH:mm:ss) $id $commit $($repo.covered)/1004 $($repo.members.pointed)/12850，证据 gate-$start/$id-*，输入 $Queue.txt"; Add-Content "$d/committed.log" $msg; Write-Output $msg
  if(git status --porcelain){throw 'unexpected working changes'}
}
