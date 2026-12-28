$base='/pd.ignore/espd/app/src/main/java/com/'
$game=$base+'github/epd/sprout/'
$prefix=@{U=$base+'watabou/utils/';D=$game;S=$game+'levels/rooms/special/';L=$game+'levels/';R=$game+'levels/rooms/';P=$game+'levels/painters/';A=$game+'actors/';C=$game+'scenes/';I=$game+'items/'}
$a=[IO.File]::ReadAllText("$PSScriptRoot/part1.txt")
$b=[IO.File]::ReadAllText("$PSScriptRoot/part2.txt")
$split=$b.IndexOf('## 锁门')
$all=$a.Replace('## 商店',$b.Substring(0,$split)+'## 商店')+"`n"+$b.Substring($split)
$all=$all -replace '\]\(([UDSLRPACI])/([\w/]+)#',{']('+$prefix[$_.Groups[1].Value]+$_.Groups[2].Value+'.java#'}
[IO.File]::WriteAllText("$PSScriptRoot/work.md",$all)
