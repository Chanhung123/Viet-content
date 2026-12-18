# Xu ly anh Antigravity bai chia trinh do (18/12/2026): ghep nhan hinh 3, cat vien trang, nen JPEG
Add-Type -AssemblyName System.Drawing
$d = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = Split-Path -Parent $d
$chinh = Join-Path $root "hinh-kich-thuoc-san\chinh-anh.ps1"
function Save-Crop($src,$dst,$cut){ $b=[System.Drawing.Bitmap]::FromFile($src); $c=$b.Clone((New-Object System.Drawing.Rectangle 0,0,$b.Width,($b.Height-$cut)),$b.PixelFormat); $b.Dispose(); $c.Save($dst,[System.Drawing.Imaging.ImageFormat]::Png); $c.Dispose() }
$t = Join-Path $d "_tam.png"
# Hinh 1: anh bia 1,91:1 (1200 x 628)
& $chinh "$d\goc-chia-trinh-do-cau-long.png" "$root\chia-trinh-do-cau-long.jpg" 0 1 1 1 1200 1.91 0.55 82
# Hinh 3: chup a3.html (anh + dai nhan), cat 44 px vien trang duoi
& "$d\chup-anh.ps1" a3
Save-Crop "$d\a3.png" $t 44; & $chinh $t "$root\trinh-y-va-tb-cau-long.jpg" 0 1 1 1 1200 0 0.5 82
# Hinh 6
& $chinh "$d\goc-giao-luu-cau-long-theo-trinh.png" "$root\giao-luu-cau-long-theo-trinh.jpg" 0 1 1 1 1200 0 0.5 82
Remove-Item $t
