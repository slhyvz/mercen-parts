# Git kurmadan GitHub "Upload files" için arşiv (node_modules / dist / .env hariç)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$out = Join-Path $root 'mercen-parts-github-upload.zip'

if (Test-Path $out) { Remove-Item $out -Force }

$staging = Join-Path $env:TEMP "mercen-parts-upload-$(Get-Random)"
New-Item -ItemType Directory -Path $staging | Out-Null

try {
  robocopy $root $staging /E /XD node_modules dist .git /XF .env .env.* mercen-parts-github-upload.zip /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "robocopy failed with $LASTEXITCODE" }

  Compress-Archive -Path (Join-Path $staging '*') -DestinationPath $out -Force
  Write-Host "Hazir: $out"
  Write-Host "GitHub -> Add file -> Upload files ile icerigi surukleyin (zip degil, staging klasorundeki dosyalar veya zipi acip yukleyin)."
} finally {
  Remove-Item $staging -Recurse -Force -ErrorAction SilentlyContinue
}