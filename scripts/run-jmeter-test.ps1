param (
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$TestPlan,

    [Parameter(Mandatory = $false)]
    [ValidateNotNullOrEmpty()]
    [string]$OutputName
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$jmeterFolder = Join-Path $projectRoot "jmeter"
$resultsFolder = Join-Path $projectRoot "results"
$reportsFolder = Join-Path $projectRoot "reports"

if (-not $TestPlan.EndsWith(".jmx")) {
    $TestPlan = "$TestPlan.jmx"
}

$testPlanPath = Join-Path $jmeterFolder $TestPlan

if ([string]::IsNullOrWhiteSpace($OutputName)) {
    $OutputName = [System.IO.Path]::GetFileNameWithoutExtension($TestPlan)
}

$resultFile = Join-Path $resultsFolder "$OutputName-results.jtl"
$reportDirectory = Join-Path $reportsFolder "$OutputName-report"

if (-not (Test-Path -Path $testPlanPath -PathType Leaf)) {
    throw "JMeter test plan was not found: $testPlanPath"
}

if (-not (Get-Command "jmeter" -ErrorAction SilentlyContinue)) {
    throw "JMeter was not found in PATH. Confirm that JMeter is installed and available globally."
}

New-Item -ItemType Directory -Path $resultsFolder -Force | Out-Null
New-Item -ItemType Directory -Path $reportsFolder -Force | Out-Null

if (Test-Path -Path $resultFile) {
    Remove-Item -Path $resultFile -Force
}

if (Test-Path -Path $reportDirectory) {
    Remove-Item -Path $reportDirectory -Recurse -Force
}

Write-Host "Running JMeter test plan: $TestPlan"
Write-Host "Result file: $resultFile"
Write-Host "HTML report: $reportDirectory"

Push-Location $projectRoot

try {
    & jmeter `
        -n `
        -t $testPlanPath `
        -l $resultFile `
        -e `
        -o $reportDirectory

    if ($LASTEXITCODE -ne 0) {
        throw "JMeter test execution failed with exit code $LASTEXITCODE."
    }
}
finally {
    Pop-Location
}

Write-Host ""
Write-Host "JMeter test completed successfully."
Write-Host "Open the report at: $(Join-Path $reportDirectory 'index.html')"