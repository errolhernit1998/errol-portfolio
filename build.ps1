$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dist = Join-Path $root 'dist'

Write-Output '==> Running production validation & build...'

# 1. Verify required source files exist
foreach ($req in @('index.html', 'styles.css', 'script.js')) {
  $p = Join-Path $root $req
  if (-not (Test-Path $p)) { throw "Missing required file: $req" }
}

$html = Get-Content (Join-Path $root 'index.html') -Raw -Encoding UTF8
$css  = Get-Content (Join-Path $root 'styles.css') -Raw -Encoding UTF8
$js   = Get-Content (Join-Path $root 'script.js')  -Raw -Encoding UTF8

# 2. Verify all local asset references in HTML and JS exist
$assetRefs = New-Object System.Collections.Generic.HashSet[string]
foreach ($m in [regex]::Matches($html, '(?:src|href)="(assets/[^"]+)"')) {
  [void]$assetRefs.Add($m.Groups[1].Value)
}
foreach ($m in [regex]::Matches($js, '"(assets/[^"]+)"')) {
  [void]$assetRefs.Add($m.Groups[1].Value)
}

$missingAssets = @()
foreach ($rel in $assetRefs) {
  $abs = Join-Path $root ($rel -replace '/', '\')
  if (-not (Test-Path $abs)) {
    $missingAssets += $rel
  }
}
if ($missingAssets.Count -gt 0) {
  throw "Missing referenced assets: $($missingAssets -join ', ')"
}

# 3. Verify CSS brace balance
$openBraces  = ([regex]::Matches($css, '\{')).Count
$closeBraces = ([regex]::Matches($css, '\}')).Count
if ($openBraces -ne $closeBraces) {
  throw "Unbalanced CSS braces: {=$openBraces vs }=$closeBraces"
}

# 4. Verify JS brace balance (strip line comments safely without touching https:// URLs)
$jsClean = [regex]::Replace($js, '(?m)^\s*//[^\r\n]*', '')
$jsClean = [regex]::Replace($jsClean, '/\*[\s\S]*?\*/', '')
$jsOpenB  = ([regex]::Matches($jsClean, '\{')).Count
$jsCloseB = ([regex]::Matches($jsClean, '\}')).Count
if ($jsOpenB -ne $jsCloseB) {
  throw "Unbalanced JS braces: {=$jsOpenB vs }=$jsCloseB"
}

# 5. Verify no unreferenced assets remain in assets/
$allAssetFiles = Get-ChildItem (Join-Path $root 'assets') -Recurse -File | ForEach-Object {
  $_.FullName.Substring($root.Length + 1) -replace '\\', '/'
}
$unusedAssets = $allAssetFiles | Where-Object { -not $assetRefs.Contains($_) }
if ($unusedAssets.Count -gt 0) {
  Write-Warning "Unused files in assets/: $($unusedAssets -join ', ')"
}

# 6. Clean and build dist/
if (Test-Path $dist) { Remove-Item $dist -Recurse -Force }
New-Item -ItemType Directory -Force -Path $dist | Out-Null

# Minify CSS safely (strip block comments and collapse excess whitespace)
$minCss = [regex]::Replace($css, '/\*[\s\S]*?\*/', '')
$minCss = [regex]::Replace($minCss, '\s+', ' ')
$minCss = [regex]::Replace($minCss, '\s*([{:;,}])\s*', '$1')
$minCss = $minCss.Replace(';}', '}').Trim()

# Write dist artifacts
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path $dist 'index.html'), $html, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $dist 'styles.css'), $minCss, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $dist 'script.js'), $js, $utf8NoBom)

# Copy only referenced assets into dist/assets/
foreach ($rel in $assetRefs) {
  $srcFile = Join-Path $root ($rel -replace '/', '\')
  $dstFile = Join-Path $dist ($rel -replace '/', '\')
  $dstDir  = Split-Path -Parent $dstFile
  if (-not (Test-Path $dstDir)) { New-Item -ItemType Directory -Force -Path $dstDir | Out-Null }
  Copy-Item $srcFile $dstFile -Force
}

$rawCssKb = [Math]::Round($css.Length / 1024, 1)
$minCssKb = [Math]::Round($minCss.Length / 1024, 1)
$distTotalKb = [Math]::Round(((Get-ChildItem $dist -Recurse -File | Measure-Object -Property Length -Sum).Sum) / 1024, 1)

Write-Output "Verified $($assetRefs.Count) referenced assets (0 missing, $($unusedAssets.Count) unused)."
Write-Output "CSS minified: ${rawCssKb} KB -> ${minCssKb} KB"
Write-Output "Production bundle ready in dist/ (${distTotalKb} KB total, $((Get-ChildItem $dist -Recurse -File).Count) files)."
