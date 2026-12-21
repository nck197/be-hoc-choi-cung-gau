# Tạo ảnh xem trước Open Graph 1200x630 cho Zalo / Facebook / Messenger khi chia sẻ link
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$iconPath = Join-Path $root 'resources\icon-1024.png'
$outPath = Join-Path $root 'docs\share-banner.png'

$w = 1200; $h = 630
$bmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Nền bầu trời & đồng cỏ
$rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
$skyGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(148, 214, 245),
    [System.Drawing.Color]::FromArgb(202, 236, 250),
    90.0
)
$g.FillRectangle($skyGrad, $rect)

$grassBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(148, 210, 117))
$g.FillEllipse($grassBrush, -150, 420, 1500, 380)

# Mây trang trí
$cloudBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(165, 255, 255, 255))
$g.FillEllipse($cloudBrush, 80, 60, 170, 52)
$g.FillEllipse($cloudBrush, 930, 50, 190, 58)
$g.FillEllipse($cloudBrush, 520, 42, 130, 40)

# Khung thẻ trắng bên phải
function Add-RoundedRect($path, $x, $y, $rw, $rh, $r) {
    $d = $r * 2
    $path.AddArc($x, $y, $d, $d, 180, 90)
    $path.AddArc($x + $rw - $d, $y, $d, $d, 270, 90)
    $path.AddArc($x + $rw - $d, $y + $rh - $d, $d, $d, 0, 90)
    $path.AddArc($x, $y + $rh - $d, $d, $d, 90, 90)
    $path.CloseFigure()
}

$shadowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
Add-RoundedRect $shadowPath 445 108 685 420 34
$shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(32, 58, 42, 30))
$g.FillPath($shadowBrush, $shadowPath)

$cardPath = New-Object System.Drawing.Drawing2D.GraphicsPath
Add-RoundedRect $cardPath 440 98 685 420 34
$cardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$g.FillPath($cardBrush, $cardPath)

# Vẽ icon chú Gấu bo tròn bên trái
$iconImg = [System.Drawing.Image]::FromFile($iconPath)
$iconClip = New-Object System.Drawing.Drawing2D.GraphicsPath
Add-RoundedRect $iconClip 82 145 310 310 64
$iconShadowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
Add-RoundedRect $iconShadowPath 88 157 310 310 64
$g.FillPath($shadowBrush, $iconShadowPath)

$state = $g.Save()
$g.SetClip($iconClip)
$g.DrawImage($iconImg, 82, 145, 310, 310)
$g.Restore($state)

# Nhãn badge vàng
$badgePath = New-Object System.Drawing.Drawing2D.GraphicsPath
Add-RoundedRect $badgePath 485 138 515 44 22
$sunBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 210, 74))
$g.FillPath($sunBrush, $badgePath)

$inkBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(58, 42, 30))
$mutedBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(108, 87, 70))
$redBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(232, 80, 58))
$whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)

$fontBadge = New-Object System.Drawing.Font('Segoe UI', 16, [System.Drawing.FontStyle]::Bold)
$fontTitle = New-Object System.Drawing.Font('Segoe UI', 40, [System.Drawing.FontStyle]::Bold)
$fontSub = New-Object System.Drawing.Font('Segoe UI', 19, [System.Drawing.FontStyle]::Regular)
$fontBtn = New-Object System.Drawing.Font('Segoe UI', 20, [System.Drawing.FontStyle]::Bold)

$g.DrawString('MIỄN PHÍ 100% · CHƠI NGAY KHÔNG CẦN TẢI', $fontBadge, $inkBrush, 505, 147)
$g.DrawString('Bé học chơi cùng Gấu', $fontTitle, $inkBrush, 482, 202)
$g.DrawString("Con vật (1–2t) · 29 chữ cái Việt · Ghép vần · Tiếng Anh`n25 trò chơi có giọng đọc chậm theo tuổi · Miễn phí 1–11 tuổi", $fontSub, $mutedBrush, 486, 286)

# Nút đỏ minh họa
$btnPath = New-Object System.Drawing.Drawing2D.GraphicsPath
Add-RoundedRect $btnPath 485 408 320 64 32
$g.FillPath($redBrush, $btnPath)
$g.DrawString('▶  Mở chơi ngay!', $fontBtn, $whiteBrush, 535, 422)

$bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

$iconImg.Dispose(); $skyGrad.Dispose(); $grassBrush.Dispose(); $cloudBrush.Dispose()
$shadowPath.Dispose(); $shadowBrush.Dispose(); $cardPath.Dispose(); $cardBrush.Dispose()
$iconClip.Dispose(); $iconShadowPath.Dispose(); $badgePath.Dispose(); $sunBrush.Dispose()
$inkBrush.Dispose(); $mutedBrush.Dispose(); $redBrush.Dispose(); $whiteBrush.Dispose()
$fontBadge.Dispose(); $fontTitle.Dispose(); $fontSub.Dispose(); $fontBtn.Dispose()
$btnPath.Dispose(); $g.Dispose(); $bmp.Dispose()

Write-Output 'Generated docs/share-banner.png (1200x630).'
