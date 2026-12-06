# Commits any changes in this folder and pushes them to GitHub (RafaPD/ratulbg).
# GitHub Pages then republishes https://rafapd.github.io/ratulbg/ within a minute or two.
# Run it by hand any time, or let the scheduled task "Rulebook Shelf - GitHub sync" run it every 15 minutes.
$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
Set-Location $repo
$log = Join-Path $PSScriptRoot "sync.log"

function Write-Log($msg) { "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')  $msg" | Out-File -FilePath $log -Append -Encoding utf8 }

try {
  # Bring in anything changed on GitHub first (e.g. edits made on github.com).
  git pull --rebase --autostash --quiet origin main 2>&1 | Out-Null

  $changes = git status --porcelain
  if (-not $changes) { exit 0 }

  git add -A
  $count = ($changes | Measure-Object).Count
  git commit --quiet -m "Auto-sync: $count file(s) updated $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
  git push --quiet origin main 2>&1 | Out-Null
  Write-Log "Pushed $count changed file(s)."
} catch {
  Write-Log "Sync failed: $($_.Exception.Message)"
  exit 1
}
