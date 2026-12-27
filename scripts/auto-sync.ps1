$ErrorActionPreference = "Stop"
$RepoDir = Split-Path -Parent $PSScriptRoot
Set-Location $RepoDir

# Skip if git lock exists (another git command is mid-flight)
if (Test-Path (Join-Path $RepoDir ".git\index.lock")) {
    exit 0
}

$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    # Check if local branch has unpushed commits ahead of origin/main
    $ahead = git rev-list --count origin/main..HEAD 2>$null
    if ($ahead -and [int]$ahead -gt 0) {
        git push origin main
        Write-Output "Pushed $ahead pending commit(s) to origin/main."
    }
    exit 0
}

# Validate before auto-committing so half-saved edits never break main
python scripts/validate-site.py
if ($LASTEXITCODE -ne 0) {
    Write-Output "Validation failed; waiting for clean file state before pushing."
    exit 0
}

git add -A
$changedFiles = @(git diff --cached --name-only)
if ($changedFiles.Count -eq 0) {
    exit 0
}

$preview = ($changedFiles | Select-Object -First 3) -join ", "
if ($changedFiles.Count -gt 3) {
    $preview += " (+" + ($changedFiles.Count - 3) + " more)"
}
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm"
$msg = "Auto-sync ($timestamp): update $preview"

git commit -m $msg
git push origin main
Write-Output "Committed and pushed: $msg"
