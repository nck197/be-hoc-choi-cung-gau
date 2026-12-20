# Tạo App Icon chuẩn Apple App Store (1024x1024 RGB 24-bit không kênh alpha)
# và Splash Screen chuẩn iPhone + iPad (2732x2732) bằng vector GDI+ chống răng cưa

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$publicIcons = Join-Path $root 'public\icons'
$assetsDir = Join-Path $root 'resources'
New-Item -ItemType Directory -Force -Path $publicIcons | Out-Null
New-Item -ItemType Directory -Force -Path $assetsDir | Out-Null

function Draw-BearGraphic {
    param(
        [System.Drawing.Graphics]$g,
        [float]$cx,
        [float]$cy,
        [float]$scale
    )

    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

    $brown = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(185, 120, 63))
    $brownDark = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(158, 98, 48))
    $beige = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(236, 192, 146))
    $cheek = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(150, 245, 139, 124))
    $ink = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(58, 42, 30))
    $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(235, 255, 255, 255))
    $mouthPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(58, 42, 30), [float](3.8 * $scale))
    $mouthPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $mouthPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

    function Fill-Circle($brush, $x, $y, $r) {
        $px = $cx + ($x - 75.0) * $scale
        $py = $cy + ($y - 75.0) * $scale
        $pr = $r * $scale
        $g.FillEllipse($brush, $px - $pr, $py - $pr, $pr * 2, $pr * 2)
    }

    function Fill-Oval($brush, $x, $y, $rx, $ry) {
        $px = $cx + ($x - 75.0) * $scale
        $py = $cy + ($y - 75.0) * $scale
        $prx = $rx * $scale
        $pry = $ry * $scale
        $g.FillEllipse($brush, $px - $prx, $py - $pry, $prx * 2, $pry * 2)
    }

    # Đổ bóng nhẹ dưới đầu gấu
    $shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(28, 58, 42, 30))
    Fill-Oval $shadowBrush 75 131 40 8

    # Tai ngoài & tai trong
    Fill-Circle $brown 38 38 21
    Fill-Circle $brown 112 38 21
    Fill-Circle $beige 38 38 11
    Fill-Circle $beige 112 38 11

    # Đầu gấu
    Fill-Circle $brown 75 80 53

    # Mõm & má hồng
    Fill-Oval $beige 75 96 26 20
    Fill-Oval $cheek 43 85 7.5 4.8
    Fill-Oval $cheek 107 85 7.5 4.8

    # Mắt & ánh sáng long lanh
    Fill-Circle $ink 55 69 6.6
    Fill-Circle $ink 95 69 6.6
    Fill-Circle $white 57.2 66.8 2.3
    Fill-Circle $white 97.2 66.8 2.3

    # Mũi
    Fill-Oval $ink 75 87 8.8 6.4
    Fill-Oval $white 72.5 84.8 2.4 1.5

    # Nụ cười cong
    $p1 = New-Object System.Drawing.PointF(($cx + (63.5 - 75.0) * $scale), ($cy + (99.0 - 75.0) * $scale))
    $p2 = New-Object System.Drawing.PointF(($cx + (70.0 - 75.0) * $scale), ($cy + (106.0 - 75.0) * $scale))
    $p3 = New-Object System.Drawing.PointF(($cx + (80.0 - 75.0) * $scale), ($cy + (106.0 - 75.0) * $scale))
    $p4 = New-Object System.Drawing.PointF(($cx + (86.5 - 75.0) * $scale), ($cy + (99.0 - 75.0) * $scale))
    $g.DrawBezier($mouthPen, $p1, $p2, $p3, $p4)

    $brown.Dispose(); $brownDark.Dispose(); $beige.Dispose(); $cheek.Dispose()
    $ink.Dispose(); $white.Dispose(); $mouthPen.Dispose(); $shadowBrush.Dispose()
}

function Save-Icon {
    param([int]$size, [string]$outPath)
    # Format24bppRgb đảm bảo 100% không có kênh alpha (yêu cầu bắt buộc của Apple App Store)
    $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

    $rect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
    $skyGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        $rect,
        [System.Drawing.Color]::FromArgb(164, 222, 248),
        [System.Drawing.Color]::FromArgb(207, 238, 250),
        90.0
    )
    $g.FillRectangle($skyGrad, $rect)

    # Dải cỏ xanh dịu ở chân icon
    $grassBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(154, 211, 122))
    $grassY = [int]($size * 0.74)
    $g.FillEllipse($grassBrush, [int](-$size * 0.2), $grassY, [int]($size * 1.4), [int]($size * 0.55))

    # Vẽ chú gấu ở trung tâm (có khoảng thoáng đẹp cho khung bo góc của iOS)
    Draw-BearGraphic -g $g -cx ($size * 0.5) -cy ($size * 0.53) -scale ($size / 186.0)

    # Ngôi sao vàng nhỏ cân đối phía trên giữa 2 tai (không bị cắt bởi bo góc iOS)
    $starBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 210, 74))
    $starCx = $size * 0.5
    $starCy = $size * 0.155
    $outerR = $size * 0.068
    $innerR = $size * 0.031
    $pts = New-Object 'System.Drawing.PointF[]' 10
    for ($i = 0; $i -lt 10; $i++) {
        $angle = (-90.0 + $i * 36.0) * [Math]::PI / 180.0
        $r = if ($i % 2 -eq 0) { $outerR } else { $innerR }
        $pts[$i] = New-Object System.Drawing.PointF([float]($starCx + $r * [Math]::Cos($angle)), [float]($starCy + $r * [Math]::Sin($angle)))
    }
    $g.FillPolygon($starBrush, $pts)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $skyGrad.Dispose(); $grassBrush.Dispose(); $starBrush.Dispose(); $g.Dispose(); $bmp.Dispose()
}

function Save-Splash {
    param([int]$size, [string]$outPath, [bool]$dark = $false)
    $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

    $rect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
    if ($dark) {
        $topCol = [System.Drawing.Color]::FromArgb(21, 49, 69)
        $botCol = [System.Drawing.Color]::FromArgb(30, 66, 91)
        $grassCol = [System.Drawing.Color]::FromArgb(63, 118, 52)
    } else {
        $topCol = [System.Drawing.Color]::FromArgb(154, 216, 244)
        $botCol = [System.Drawing.Color]::FromArgb(191, 230, 245)
        $grassCol = [System.Drawing.Color]::FromArgb(148, 210, 117)
    }

    $skyGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $topCol, $botCol, 90.0)
    $g.FillRectangle($skyGrad, $rect)

    $grassBrush = New-Object System.Drawing.SolidBrush($grassCol)
    $g.FillRectangle($grassBrush, 0, [int]($size * 0.58), $size, [int]($size * 0.42))

    # Vẽ chú gấu ở giữa vùng an toàn (tương thích mọi tỷ lệ màn hình iPhone & iPad)
    Draw-BearGraphic -g $g -cx ($size * 0.5) -cy ($size * 0.48) -scale ($size / 420.0)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $skyGrad.Dispose(); $grassBrush.Dispose(); $g.Dispose(); $bmp.Dispose()
}

Save-Icon 1024 (Join-Path $assetsDir 'icon-1024.png')
Save-Icon 512 (Join-Path $publicIcons 'icon-512.png')
Save-Icon 192 (Join-Path $publicIcons 'icon-192.png')
Save-Icon 180 (Join-Path $publicIcons 'icon-180.png')
Save-Splash 2732 (Join-Path $assetsDir 'splash-2732.png') $false
Save-Splash 2732 (Join-Path $assetsDir 'splash-dark-2732.png') $true

Write-Output 'Generated icons and splash screens successfully.'
