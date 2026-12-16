param($in,$out,[int]$cx,[int]$cy,[int]$r,[int]$dx,[int]$dy)
Add-Type -AssemblyName System.Drawing
$b=[System.Drawing.Bitmap]::FromFile($in);$n=New-Object System.Drawing.Bitmap $b;$b.Dispose()
$o=$n.Clone()
for($y=$cy-$r;$y -le $cy+$r;$y++){for($x=$cx-$r;$x -le $cx+$r;$x++){
 $d=[Math]::Sqrt(($x-$cx)*($x-$cx)+($y-$cy)*($y-$cy));if($d -gt $r){continue}
 $w=[Math]::Min(1,(1-$d/$r)*1.8)
 $a=$o.GetPixel($x,$y);$s=$o.GetPixel($x+$dx,$y+$dy)
 $n.SetPixel($x,$y,[System.Drawing.Color]::FromArgb([int]($s.R*$w+$a.R*(1-$w)),[int]($s.G*$w+$a.G*(1-$w)),[int]($s.B*$w+$a.B*(1-$w))))}}
$n.Save($out);$c=$n.Clone((New-Object System.Drawing.Rectangle 1000,440,200,190),$n.PixelFormat);$c.Save((Join-Path (Split-Path $out) 'zoom.png'))
