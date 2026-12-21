# Верста — раскладка записей озвучки по нужным именам.
# Запуск (пример):
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools\apply-recordings.ps1 -Source "$env:USERPROFILE\Videos"
#
# Что делает:
#   1) берёт файлы записей из -Source (.mkv/.mp4/.wav/.m4a/.ogg/.flac),
#   2) сортирует их по дате создания (и по имени, если даты совпали),
#   3) сопоставляет по порядку со строками списка docs\audio-recording-list.csv,
#      у которых статус «записать»,
#   4) конвертирует в WAV 16 кГц, моно, 16 бит и кладёт в audio\ под нужным именем.
#
# Требуется ffmpeg для конвертации (если исходник не WAV).
# Если ffmpeg нет: winget install Gyan.FFmpeg

param(
  [Parameter(Mandatory = $true)][string]$Source,
  [string]$List = (Join-Path $PSScriptRoot '..\docs\audio-recording-list.csv'),
  [string]$Dest = (Join-Path $PSScriptRoot '..\audio'),
  [int]$Take = 0,
  [switch]$DryRun,
  [switch]$All
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$List = [IO.Path]::GetFullPath($List)
$Dest = [IO.Path]::GetFullPath($Dest)
$Source = [IO.Path]::GetFullPath($Source)

if (-not (Test-Path $List)) { throw "Не найден список: $List" }
if (-not (Test-Path $Source)) { throw "Не найдена папка с записями: $Source" }
if (-not (Test-Path $Dest)) { New-Item -ItemType Directory -Path $Dest | Out-Null }

# --- ffmpeg ---
$ffmpeg = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
if (-not $ffmpeg) {
  $cand = @(
    "$env:LOCALAPPDATA\Microsoft\WinGet\Links\ffmpeg.exe",
    "$env:ProgramFiles\ffmpeg\bin\ffmpeg.exe",
    "C:\ffmpeg\bin\ffmpeg.exe"
  ) | Where-Object { Test-Path $_ } | Select-Object -First 1
  $ffmpeg = $cand
}

# --- список ---
$rows = Import-Csv -Path $List -Delimiter ';' -Encoding UTF8
if ($All) {
  $rows = $rows | Sort-Object { [int]$_.Номер }
} else {
  $rows = $rows | Where-Object { $_.Статус -eq 'записать' } | Sort-Object { [int]$_.Номер }
}

if ($Take -gt 0) { $rows = $rows | Select-Object -First $Take }
if (-not $rows) { throw "В списке нет строк со статусом «записать»." }

# --- записи ---
$exts = @('.mkv', '.mp4', '.wav', '.m4a', '.ogg', '.flac', '.webm')
$files = Get-ChildItem -LiteralPath $Source -File |
  Where-Object { $exts -contains $_.Extension.ToLower() } |
  Sort-Object CreationTime, LastWriteTime, Name

if (-not $files) { throw "В папке нет аудиофайлов: $Source" }

Write-Host "Строк к записи: $($rows.Count); файлов найдено: $($files.Count)"
if ($files.Count -ne $rows.Count) {
  Write-Warning "Количество файлов ($($files.Count)) не совпадает с числом строк ($($rows.Count))."
  Write-Warning "Скрипт возьмёт первые $([Math]::Min($files.Count, $rows.Count)) пар. Проверьте порядок записи."
}

$n = [Math]::Min($files.Count, $rows.Count)
$ok = 0; $fail = 0
for ($i = 0; $i -lt $n; $i++) {
  $src = $files[$i]
  $row = $rows[$i]
  $loud = $row.Файл.Replace('/', '\')
  $target = Join-Path $Dest $loud

  if ($DryRun) {
    Write-Host ("[{0}] {1} -> {2}" -f $row.Номер, $src.Name, $target)
    continue
  }

  try {
    if (-not (Test-Path (Split-Path $target))) { New-Item -ItemType Directory -Path (Split-Path $target) -Force | Out-Null }
    if ($src.Extension.ToLower() -eq '.wav' -and -not $ffmpeg) {
      Copy-Item -LiteralPath $src.FullName -Destination $target -Force
    } elseif ($ffmpeg) {
      & $ffmpeg -hide_banner -loglevel error -y -i $src.FullName -ar 16000 -ac 1 -c:a pcm_s16le $target
      if ($LASTEXITCODE -ne 0) { throw "ffmpeg вернул код $LASTEXITCODE" }
    } else {
      throw "Нужен ffmpeg для конвертации $($src.Extension) в WAV. Установите: winget install Gyan.FFmpeg"
    }
    $ok++
    Write-Host ("[{0}] {1} -> {2}" -f $row.Номер, $src.Name, $target) -ForegroundColor Green
  } catch {
    $fail++
    Write-Host ("[{0}] ОШИБКА: {1}" -f $row.Номер, $_.Exception.Message) -ForegroundColor Red
  }
}

Write-Host ""
Write-Host "Готово: $ok, ошибок: $fail"
if (-not $ffmpeg) { Write-Warning "ffmpeg не найден — установите: winget install Gyan.FFmpeg" }
