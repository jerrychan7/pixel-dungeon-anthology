$d='../../porting.ignore/espd/full/fx-environment'
$rows=foreach($pair in 'Pushing','Flare','Halo','BlobEmitter','TorchHalo','ShadowBox','IceBlock','Ripple','Speck:factory','CellEmitter:get','CellEmitter:center','CellEmitter:bottom','Splash:at','GameScene:ripple','Blob:use','Flare:show','IceBlock:melt','ShadowBox:boxRect'){
$file,$s=$pair.Split(':');if(!$s){$s=$file}; $x=ConvertFrom-Json -InputObject ([IO.File]::ReadAllText((Resolve-Path "$d/$file-$s.json")))
foreach($r in $x.callers){ foreach($ln in $r.lines){[pscustomobject]@{path=$r.filePath;line=$ln;caller=$r.name}}}}
foreach($g in ($rows|Group-Object path)){
$path=$g.Name; $name=$path.Split('/')[-1];$ns=$g.Group.line|Sort-Object -Unique
$lo=[Math]::Max(1,($ns|Measure-Object -Minimum).Minimum-3);$hi=($ns|Measure-Object -Maximum).Maximum+4
$src=../../node_modules/.bin/codegraph.cmd node -f $path --offset $lo --limit ($hi-$lo+1)
"$name";foreach($line in $src){if($line -match '^(\d+)\s+(.+)' -and ($ns -contains [int]$Matches[1] -or $line -match 'Speck\.|CellEmitter\.|Pushing\(|Splash\.at|Flare\(|Halo\(|\.ripple\(|\.boxRect\(')){ $line.Trim() -replace '\s+',' ' }}}
