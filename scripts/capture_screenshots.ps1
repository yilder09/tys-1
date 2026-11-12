# Script para capturar evidencias fotográficas del sitio web
$edge = (Get-Item "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" -ErrorAction SilentlyContinue).FullName
if (-not $edge) {
  $edge = (Get-Item "C:\Program Files\Google\Chrome\Application\chrome.exe" -ErrorAction SilentlyContinue).FullName
}

Write-Output "Usando navegador: $edge"

# Iniciar servidor de Next.js en puerto 3005
$server = Start-Process -FilePath "npx.cmd" -ArgumentList "next start -p 3005" -WorkingDirectory "C:\Users\User\Downloads\pasteleria-catalogo" -PassThru -NoNewWindow
Write-Output "Iniciando servidor Next.js PID: $($server.Id)..."

Start-Sleep -Seconds 6

# Directorio de salida
$outDir = "C:\Users\User\Downloads\pasteleria-catalogo\pruebas-unitarias\capturas"
New-Item -ItemType Directory -Path $outDir -Force | Out-Null

# Lista de capturas a realizar
$capturas = @(
  @{ url = "http://localhost:3005/"; file = "$outDir\01_inicio_escritorio.png"; size = "1366,768" },
  @{ url = "http://localhost:3005/"; file = "$outDir\02_inicio_movil_amigable.png"; size = "390,844" },
  @{ url = "http://localhost:3005/catalogo"; file = "$outDir\03_catalogo_escritorio.png"; size = "1366,768" },
  @{ url = "http://localhost:3005/catalogo"; file = "$outDir\04_catalogo_movil_filtros.png"; size = "390,844" },
  @{ url = "http://localhost:3005/nosotros"; file = "$outDir\05_nosotros_historia_flota.png"; size = "1366,768" },
  @{ url = "http://localhost:3005/nosotros"; file = "$outDir\06_nosotros_movil.png"; size = "390,844" },
  @{ url = "http://localhost:3005/admin"; file = "$outDir\07_admin_login_protegido.png"; size = "1366,768" }
)

foreach ($c in $capturas) {
  Write-Output "Capturando $($c.file)..."
  $proc = Start-Process -FilePath $edge -ArgumentList "--headless --disable-gpu --window-size=$($c.size) --screenshot=`"$($c.file)`" $($c.url)" -Wait -PassThru
}

# Detener el servidor
Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
Write-Output "Capturas completadas exitosamente."
