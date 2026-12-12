Add-Type -AssemblyName System.Drawing

$projectRoot = Split-Path -Parent $PSScriptRoot
$logoPath = Join-Path $projectRoot "public\logo.jpg"

if (-not (Test-Path $logoPath)) {
    Write-Error "Logo not found at $logoPath"
    exit 1
}

$img = [System.Drawing.Bitmap]::FromFile($logoPath)

# 1. Generate 64x64 icon and save as favicon.ico (multi-platform compatible)
$thumb = New-Object System.Drawing.Bitmap 64, 64
$g = [System.Drawing.Graphics]::FromImage($thumb)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.DrawImage($img, 0, 0, 64, 64)
$g.Dispose()

$hIcon = $thumb.GetHicon()
$icon = [System.Drawing.Icon]::FromHandle($hIcon)

$pubFavicon = Join-Path $projectRoot "public\favicon.ico"
$appFavicon = Join-Path $projectRoot "src\app\favicon.ico"

$fsPub = New-Object System.IO.FileStream $pubFavicon, ([System.IO.FileMode]::Create)
$icon.Save($fsPub)
$fsPub.Close()

$fsApp = New-Object System.IO.FileStream $appFavicon, ([System.IO.FileMode]::Create)
$icon.Save($fsApp)
$fsApp.Close()

# 2. Generate 192x192 PNG for Next.js App Router icon.png
$png192 = New-Object System.Drawing.Bitmap 192, 192
$g192 = [System.Drawing.Graphics]::FromImage($png192)
$g192.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g192.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g192.DrawImage($img, 0, 0, 192, 192)
$g192.Dispose()

$pubIcon = Join-Path $projectRoot "public\icon.png"
$appIcon = Join-Path $projectRoot "src\app\icon.png"
$png192.Save($pubIcon, [System.Drawing.Imaging.ImageFormat]::Png)
$png192.Save($appIcon, [System.Drawing.Imaging.ImageFormat]::Png)

# 3. Generate 180x180 PNG for Apple Touch Icon
$png180 = New-Object System.Drawing.Bitmap 180, 180
$g180 = [System.Drawing.Graphics]::FromImage($png180)
$g180.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g180.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g180.DrawImage($img, 0, 0, 180, 180)
$g180.Dispose()

$pubApple = Join-Path $projectRoot "public\apple-icon.png"
$appApple = Join-Path $projectRoot "src\app\apple-icon.png"
$png180.Save($pubApple, [System.Drawing.Imaging.ImageFormat]::Png)
$png180.Save($appApple, [System.Drawing.Imaging.ImageFormat]::Png)

$img.Dispose()
$thumb.Dispose()
$png192.Dispose()
$png180.Dispose()

Write-Output "Successfully generated favicon.ico, icon.png, and apple-icon.png from public/logo.jpg"
