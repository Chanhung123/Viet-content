# Xu ly anh bai giay cau long: cat vien trang, che mat nguoi nen, nen JPEG
Add-Type -AssemblyName System.Drawing
$d = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = Split-Path -Parent $d
$chinh = Join-Path $root "hinh-kich-thuoc-san\chinh-anh.ps1"
function Save-Crop($src,$dst,$cut){ $b=[System.Drawing.Bitmap]::FromFile($src); $c=$b.Clone((New-Object System.Drawing.Rectangle 0,0,$b.Width,($b.Height-$cut)),$b.PixelFormat); $b.Dispose(); $c.Save($dst,[System.Drawing.Imaging.ImageFormat]::Png); $c.Dispose() }
function Save-Pixelate($src,$dst,$boxes){ $b=[System.Drawing.Bitmap]::FromFile($src); $bmp=New-Object System.Drawing.Bitmap $b; $b.Dispose(); foreach($r in $boxes){ $s=8; for($y=$r[1];$y -lt $r[1]+$r[3];$y+=$s){ for($x=$r[0];$x -lt $r[0]+$r[2];$x+=$s){ $c=$bmp.GetPixel([Math]::Min($x+$s/2,$bmp.Width-1),[Math]::Min($y+$s/2,$bmp.Height-1)); for($yy=$y;$yy -lt [Math]::Min($y+$s,$r[1]+$r[3]);$yy++){ for($xx=$x;$xx -lt [Math]::Min($x+$s,$r[0]+$r[2]);$xx++){ $bmp.SetPixel($xx,$yy,$c) } } } } }; $bmp.Save($dst,[System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose() }
$t = Join-Path $d "_tam.png"
# Hinh 2, 5, 7: anh da ghep chu, cat 44 px vien trang duoi
Save-Crop "$d\a2.png" $t 44; & $chinh $t "$root\giay-cau-long-va-giay-chay-bo.jpg" 0 1 1 1 1200 0 0.5 82
Save-Crop "$d\a5.png" $t 44; & $chinh $t "$root\cach-do-chan-chon-size-giay-cau-long.jpg" 0 1 1 1 1200 0 0.5 82
Save-Crop "$d\a7.png" $t 44; & $chinh $t "$root\giay-cau-long-mon-de-can-thay.jpg" 0 1 1 1 1200 0 0.5 72
# Hinh 1: anh bia 1,91:1
& $chinh "$d\goc-lua-chon-giay-cau-long.png" "$root\lua-chon-giay-cau-long.jpg" 0 1 1 1 1200 1.91 0.55 82
# Hinh 3
& $chinh "$d\goc-de-giay-cau-long-cao-su-non.png" "$root\de-giay-cau-long-cao-su-non.jpg" 0 1 1 1 1200 0 0.5 72
# Hinh 4 (phuong an 2): che mat 2 nguoi o nen
Save-Pixelate "$d\goc-buoc-len-luoi-giay-cau-long-2.png" $t @(@(495,352,40,40),@(605,372,30,30))
& $chinh $t "$root\buoc-len-luoi-giay-cau-long.jpg" 0 1 1 1 1200 0 0.5 82
Remove-Item $t
