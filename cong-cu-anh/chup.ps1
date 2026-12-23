# Chup trang HTML thanh anh PNG bang Chrome chay an, tu cat bo phan trang thua o duoi.
# Cach chay: powershell -ExecutionPolicy Bypass -File cong-cu-anh\chup.ps1 <duong dan file .html> [rong px, mac dinh 900]
# Anh PNG luu canh file .html, cung ten. Trang ve hinh dung chung kieu chu: <link rel="stylesheet" href="../../../cong-cu-anh/chung.css">
param([Parameter(Mandatory=$true)][string]$html, [int]$rong = 900)
$html = (Resolve-Path $html).Path
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { Write-Error "Khong tim thay Chrome"; exit 1 }
$dir = Split-Path -Parent $html
$name = [IO.Path]::GetFileNameWithoutExtension($html)
$raw = Join-Path $dir "_raw_$name.png"
$out = Join-Path $dir "$name.png"
$url = "file:///" + ($html -replace '\\','/' -replace ' ','%20')
& $chrome --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=1 --virtual-time-budget=3000 "--window-size=$rong,3200" "--screenshot=$raw" $url 2>$null | Out-Null
Start-Sleep -Milliseconds 300
Add-Type -AssemblyName System.Drawing
$bmp = [System.Drawing.Bitmap]::FromFile($raw)
$h = $bmp.Height; $last = 0
for ($y = $h - 1; $y -ge 0; $y--) {
  $found = $false
  for ($x = 0; $x -lt $bmp.Width; $x += 3) { $c = $bmp.GetPixel($x, $y); if ($c.R -lt 245 -or $c.G -lt 245 -or $c.B -lt 245) { $found = $true; break } }
  if ($found) { $last = $y; break }
}
$newH = [Math]::Min($h, $last + 44)
$crop = $bmp.Clone((New-Object System.Drawing.Rectangle 0, 0, $bmp.Width, $newH), $bmp.PixelFormat)
$bmp.Dispose(); $crop.Save($out, [System.Drawing.Imaging.ImageFormat]::Png); $crop.Dispose()
Remove-Item $raw
Write-Output "$name.png ${rong}x$newH"
