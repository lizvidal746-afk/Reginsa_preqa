# Script para ejecutar tests y generar reporte Allure (Windows)

Write-Host "🧪 Ejecutando tests con Allure Reporter..." -ForegroundColor Cyan
npm test

Write-Host ""
Write-Host "📊 Generando reporte Allure..." -ForegroundColor Cyan
npx allure generate ./allure-results -o ./allure-report --clean

Write-Host ""
Write-Host "✅ Reporte generado en: ./allure-report" -ForegroundColor Green
Write-Host ""
Write-Host "Para ver el reporte, ejecuta:" -ForegroundColor Yellow
Write-Host "  npx allure open ./allure-report" -ForegroundColor White
