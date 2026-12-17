param([string]$ProjectPath = (Get-Location).Path)
$ErrorActionPreference = 'Stop'
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw 'Git is required. Add it to PATH before running this script.'
}
New-Item -ItemType Directory -Force -Path $ProjectPath | Out-Null
Push-Location -LiteralPath $ProjectPath
try {
    git --version
    New-Item -ItemType Directory -Force -Path src,tests,docs | Out-Null
    if (-not (Test-Path -LiteralPath '.git')) {
        git init -b main
        if ($LASTEXITCODE -ne 0) { throw 'Git initialization failed.' }
    }
    if (-not (Test-Path -LiteralPath '.gitignore')) {
        @('node_modules/', '.env', '*.log', 'dist/') | Set-Content -Encoding ascii .gitignore
    }
    Write-Output ('Ready: ' + (Get-Location).Path)
    Get-ChildItem -Force -Name
} finally {
    Pop-Location
}
