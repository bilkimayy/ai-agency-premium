$ErrorActionPreference = "Stop"

Write-Output "Fetching latest GitHub CLI release info..."
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/cli/cli/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*_windows_amd64.zip" }
$url = $asset.browser_download_url

Write-Output "Downloading from $url..."
Invoke-WebRequest -Uri $url -OutFile "gh.zip"

Write-Output "Extracting archive to $Home\gh-cli..."
Expand-Archive -Path "gh.zip" -DestinationPath "$Home\gh-cli" -Force

$extractedDir = Get-ChildItem -Path "$Home\gh-cli" -Directory | Select-Object -First 1
$binPath = Join-Path $extractedDir.FullName "bin"

Write-Output "Adding $binPath to User PATH..."
$userPath = [System.Environment]::GetEnvironmentVariable("Path", "User")
if ($userPath -notlike "*$binPath*") {
    [System.Environment]::SetEnvironmentVariable("Path", "$userPath;$binPath", "User")
    # Also update current session path
    $env:Path = "$env:Path;$binPath"
}

Write-Output "Cleaning up temporary files..."
Remove-Item -Path "gh.zip" -Force

Write-Output "GitHub CLI installed successfully!"
