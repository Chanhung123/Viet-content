param([string]$src,[string]$out,[double]$br=0.04,[double]$ct=1.08,[double]$sat=1.12,[double]$gamma=1.0,[int]$maxW=1200,[double]$ratio=0,[double]$cy=0.5,[int]$q=80)
Add-Type -AssemblyName System.Drawing
$img=[System.Drawing.Image]::FromFile($src)
$sw=$img.Width;$sh=$img.Height;$sx=0;$sy=0
if($ratio -gt 0){ $nh=[int]($sw/$ratio); if($nh -le $sh){$sy=[int](($sh-$nh)*$cy);$sh=$nh}else{$nw=[int]($sh*$ratio);$sx=[int](($sw-$nw)/2);$sw=$nw} }
$w=[Math]::Min($maxW,$sw);$h=[int]($sh*$w/$sw)
$bmp=New-Object System.Drawing.Bitmap $w,$h
$g=[System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode='HighQualityBicubic';$g.SmoothingMode='HighQuality';$g.PixelOffsetMode='HighQuality'
$lr=0.2126;$lg=0.7152;$lb=0.0722;$s=$sat
$t=(1-$ct)/2+$br
$m=@(
 @([single](($lr*(1-$s)+$s)*$ct),[single]($lr*(1-$s)*$ct),[single]($lr*(1-$s)*$ct),0,0),
 @([single]($lg*(1-$s)*$ct),[single](($lg*(1-$s)+$s)*$ct),[single]($lg*(1-$s)*$ct),0,0),
 @([single]($lb*(1-$s)*$ct),[single]($lb*(1-$s)*$ct),[single](($lb*(1-$s)+$s)*$ct),0,0),
 @(0,0,0,1,0),
 @([single]$t,[single]$t,[single]$t,0,1))
$cm=New-Object System.Drawing.Imaging.ColorMatrix(,[single[][]]$m)
$ia=New-Object System.Drawing.Imaging.ImageAttributes
$ia.SetColorMatrix($cm)
if($gamma -ne 1.0){$ia.SetGamma([single]$gamma)}
$g.DrawImage($img,(New-Object System.Drawing.Rectangle 0,0,$w,$h),$sx,$sy,$sw,$sh,[System.Drawing.GraphicsUnit]::Pixel,$ia)
$enc=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}
$ep=New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality,[long]$q)
$bmp.Save($out,$enc,$ep)
$g.Dispose();$bmp.Dispose();$img.Dispose()
"{0} {1}x{2} {3:N0} KB" -f (Split-Path $out -Leaf),$w,$h,((Get-Item $out).Length/1KB)
