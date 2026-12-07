param([Parameter(Mandatory=$true)][string]$Root, [string]$FileList)
$ErrorActionPreference = 'Stop'
$auditRoot = (Resolve-Path -LiteralPath $Root).Path
if ($FileList) {
    $files = Get-Content -LiteralPath $FileList -Raw -Encoding UTF8 | ConvertFrom-Json
}
else {
    $config = Get-Content -LiteralPath (Join-Path $auditRoot 'herramientas/expediente.json') -Raw -Encoding UTF8 | ConvertFrom-Json
    $files = @($config.documents | ForEach-Object { [IO.Path]::ChangeExtension((Join-Path $auditRoot $_.path), '.docx') })
    $files += Join-Path $auditRoot '03_AUDITORIA_SISTEMAS/01_LEGAJO_PERMANENTE/LEGAJO_PERMANENTE.docx'
    $files += Join-Path $auditRoot '03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/LEGAJO_PLANIFICACION.docx'
}
$word = $null
try {
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $word.DisplayAlerts = 0
    $word.AutomationSecurity = 3
    foreach ($file in $files) {
        if (-not [IO.Path]::IsPathRooted($file)) { $file = Join-Path $auditRoot $file }
        $resolved = [IO.Path]::GetFullPath($file)
        if (-not $resolved.StartsWith($auditRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) { throw 'Document outside workspace' }
        $doc = $null
        try {
            $doc = $word.Documents.Open($resolved, $false, $true)
            $doc.Repaginate()
            $doc.ExportAsFixedFormat([IO.Path]::ChangeExtension($resolved, '.pdf'), 17)
            Write-Output ([IO.Path]::GetFileName($resolved))
        }
        finally {
            if ($null -ne $doc) { $doc.Close(0); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($doc) }
        }
    }
}
finally {
    if ($null -ne $word) { $word.Quit(); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($word) }
}
