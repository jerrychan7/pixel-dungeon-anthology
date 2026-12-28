param([string]$paths,[string]$pattern,[int]$before=1,[int]$after=1)
$root='app/src/main/java/com/github/epd/sprout/'
foreach($p in $paths.Split(' ')){
  $r= & ../../node_modules/.bin/codegraph.cmd node --file "$root$p.java" --limit 9000
  $lines = @($r | Where-Object {$_ -match '^\d+\s'})
  while(($r -join "`n") -match 'of (\d+) — pass' -and $lines.Count -lt [int]$Matches[1]){ $r= & ../../node_modules/.bin/codegraph.cmd node --file "$root$p.java" --offset ($lines.Count+1) --limit 9000; $lines+=@($r | Where-Object {$_ -match '^\d+\s'}) }
  "=== $p ($($lines.Count))"
  $end=-1
  for($i=0;$i -lt $lines.Count;$i++){if($lines[$i] -match $pattern -and $lines[$i] -notmatch '\simport '){for($j=[Math]::Max(0,[Math]::Max($end+1,$i-$before));$j -le [Math]::Min($i+$after,$lines.Count-1);$j++){ $lines[$j].TrimEnd();$end=$j }}}
}
