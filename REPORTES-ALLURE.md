# 📊 Reportes con Allure - REGINSAQA Automation

## ✅ Qué ves en los reportes

- ✅ **Casos de prueba**: Paso a paso detalladocon timestamps
- 📸 **Screenshots**: Capturados automáticamente en cada paso
- ⚠️ **Errores**: Con screenshot del momento exacto del fallo
- 📊 **Estadísticas**: Porcentaje de éxito, duración, etc.
- 🔄 **Historial**: Resultados de ejecuciones anteriores

---

## 🚀 Cómo ejecutar con reportes

### Opción 1: Ejecutar tests y generar reporte (RECOMENDADO)

**En Windows (PowerShell):**
```powershell
.\generate-report.ps1
```

**En Linux/Mac:**
```bash
bash generate-report.sh
```

### Opción 2: Ejecutar solo tests (sin reporte)
```bash
npm run test:login        # Solo TEST 01
npm run test:admin        # Solo TEST 02
npm test                  # Todos los tests
```

### Opción 3: Generar reporte de tests anteriores
```bash
npx allure generate ./allure-results -o ./allure-report --clean
npx allure open ./allure-report
```

---

## 📂 Estructura de reportes

```
reginsaqa-automation/
├── allure-results/         ← Datos sin procesar (NO EDITAR)
├── allure-report/          ← Reporte HTML final (genera automáticamente)
├── screenshots/            ← Capturas de pantalla (generadas por tests)
└── generate-report.ps1     ← Script para generar reporte
```

---

## 📸 Screenshots capturados automáticamente

### En cada test exitoso:
- ✅ `01-pagina-inicial` - Página de login
- ✅ `01-login-exitoso` - Dashboard después de login

### En cada error:
- ❌ `error-TIMESTAMP` - Momento exacto del fallo

---

## 🎯 Cómo interpretar reportes

### Dashboard Allure
1. **Estado General**: % Pasados/Fallidos
2. **Timeline**: Duración de cada test
3. **Suites**: Agrupados por describe()
4. **Cases**: Cada it()

### Por cada test:
- **Steps**: Pasos del test
- **Attachments**: Screenshots
- **Logs**: console.log()
- **Duration**: Cuánto tardó

---

## 🔧 Configuración

### Timeout de tests
En `.mocharc.json`:
```json
"timeout": 60000  // 60 segundos
```

### Resultados de Allure
En `.mocharc.json`:
```json
"reporterOptions": {
  "resultsDir": "./allure-results"
}
```

### Screenshots
Se generan automáticamente en cada:
- ✅ Éxito
- ❌ Fallo
- 📸 Llamada a `takeScreenshot()`

---

## 💡 Ejemplos de uso

### Ver reporte web bonito
```bash
npx allure open ./allure-report
```
Abre automáticamente en navegador con:
- Dashboard interactivo
- Gráficos de tendencias
- Screenshots embebidos
- Detalles completos

### Limpiar resultados antiguos
```bash
Remove-Item allure-results -Recurse -Force   # Windows
rm -rf allure-results                         # Linux/Mac
```

---

## 📝 Lo que ves en el test

### En consola (terminal):
```
✅ TEST 01: LOGIN - Validar acceso al sistema REGINSAQA
🔧 SETUP: Iniciando navegador Selenium Grid
...
📍 PASO 1: Navegando a https://reginsaqa.sunedu.gob.pe
✓ PASO 2: Validando 'Sistema Reginsa v2.0.0'
...
📸 Screenshot capturado: 01-login-exitoso
✅ TEST 1.1 PASADO
```

### En reporte Allure (web):
- Cada paso con timing
- Cada screenshot embebido
- Errores destacados
- Histórico de ejecuciones

---

**¡Listo! Ahora ejecuta los tests y genera el reporte.** 🚀
