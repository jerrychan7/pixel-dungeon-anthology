param([string]$files,[string]$pattern='.',[string]$ranges='')
foreach($n in $files.Split(',')){
$p=if($n.StartsWith('@')){'com/watabou/'+$n.Substring(1)}else{'com/github/epd/sprout/'+$n}
Write-Output "---$n"
../../node_modules/.bin/codegraph.cmd node -f app/src/main/java/$p.java --limit 8000 | ForEach-Object {if($_ -match '^(\d+)\s+(.+)$'){$i=[int]$Matches[1];$s=$Matches[2].Trim();if($s -and $s -notmatch '^import ' -and $s -match $pattern -and (!$ranges -or ($ranges.Split(',')|Where-Object {$a=$_.Split('-');$i -ge [int]$a[0] -and $i -le [int]$a[-1]}))){"$i $s"}}else{if($_ -match 'truncat|error|not found'){$_}}}
}
