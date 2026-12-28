$d='../../porting.ignore/espd/full/world'
$p='app/src/main/java/com/github/epd/sprout/'
$files = (../../node_modules/.bin/codegraph.cmd callers Dungeon -f Dungeon.java -l 30000 -j | ConvertFrom-Json).definitions[0].callers.filePath | Sort-Object -Unique
$first='actors/hero/Hero','actors/mobs/Mob','levels/Level','scenes/GameScene','actors/Actor','Rankings','GamesInProgress','windows/WndResurrect','actors/hero/HeroClass','levels/RegularLevel','scenes/StartScene','Statistics','actors/Char','items/Heap','items/Item','windows/WndRanking'
$first = @($first | ForEach-Object { $p + $_ + '.java' } | Where-Object { $files -contains $_ })
foreach($f in @($first)+@($files | Where-Object {$_ -notin $first -and $_ -notmatch 'InterlevelScene.java$'})){
 if($f -in $first -or $f -le ($p+'scenes/SurfaceScene.java')){continue}
 if((Get-Date -Format HHmm) -ge '0530'){break}
 $off=1
 do {
 $a=../../node_modules/.bin/codegraph.cmd node -f $f --limit 5000 --offset $off
 if($LASTEXITCODE -ne 0){throw $f}
 if($f -in $first){$a >> "$d/$($f.Split('/')[-1]).log"}
 $a | Where-Object {$_ -match '^\d+\s+.*Dungeon\.' -and $_ -notmatch '(ShatteredPixelDungeon|import )'} | ForEach-Object { $f.Replace($p,'')+':'+$_.Trim() } >> $d/sites.log
 $off=0
 if($a[-1] -match 'lines \d+–(\d+) of (\d+)' -and [int]$Matches[1] -lt [int]$Matches[2]){$off=1+[int]$Matches[1]}
 }while($off -gt 0)
 $f >> $d/done.log
}
