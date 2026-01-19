#!/bin/bash
# Script para ejecutar tests y generar reporte Allure

echo "🧪 Ejecutando tests con Allure Reporter..."
npm test

echo ""
echo "📊 Generando reporte Allure..."
npx allure generate ./allure-results -o ./allure-report --clean

echo ""
echo "✅ Reporte generado en: ./allure-report"
echo ""
echo "Para ver el reporte, ejecuta:"
echo "  npx allure open ./allure-report"
