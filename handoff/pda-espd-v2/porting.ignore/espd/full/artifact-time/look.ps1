param([string]$names,[string]$pattern='TimekeepersHourglass|Thievery|MasterThievesArmband|LloydsBeacon|CloakOfShadows|sandBags|timeFreeze|timeStasis|cloakStealth',[int]$before=2,[int]$after=4)
foreach($n in $names.Split(',')){
 $s = ../../node_modules/.bin/codegraph.cmd node -f "app/src/main/java/com/github/epd/sprout/$n.java" --limit 9000
 $n; $s | Select-String -Pattern "^\d+\s+.*($pattern)" -Context $before,$after | % {$_.ToString()}; $s[-1]
}
