# 🚀 GUÍA RÁPIDA - Cómo ejecutar Tests

## ✅ Ejecutar SOLO TEST 01 (Login) - CON NAVEGADOR VISIBLE

```bash
npx mocha tests/01-login.test.js --reporter spec --timeout 60000
```

**Qué pasa:**
1. Se abre Chrome automáticamente
2. Ejecuta TEST 1.1: Login exitoso
3. Ejecuta TEST 1.2: Error con contraseña incorrecta
4. **Navegador se mantiene abierto** para que inspecciones los resultados

**Duración:** ~22 segundos

---

## 🔍 Cómo inspeccionar el menú "Infractor y Sanción"

Después de que TEST 01 termine y Chrome esté abierto:

1. **Abre DevTools:** Presiona `F12` en el navegador
2. **Ve a Elements/Inspector**
3. **Busca el menú lateral izquierdo**
4. **Encuentra "Infractor y Sanción"**
5. **Click derecho → Copy → Copy Element** (o copia el HTML)
6. **Comparte ese HTML conmigo**

---

## 📸 Screenshots capturados

Después de los tests, encontrarás screenshots en:
```
D:\SUNEDU\SELENIUM\reginsaqa-automation\screenshots\

- 01-pagina-inicial
- 01-login-exitoso
- 02-login-error-contrasena-incorrecta
```

---

## 📊 Generar Reporte Allure (PRÓXIMO PASO)

Cuando quieras ver un reporte bonito con gráficos:

```bash
npx allure generate ./allure-results -o ./allure-report --clean
npx allure open ./allure-report
```

Esto abrirá un dashboard con:
- ✅ Tests pasados (1.1 y 1.2)
- 📸 Todos los screenshots
- 📊 Estadísticas y gráficos
- ⏱️ Tiempos de ejecución

---

## 🛑 Cerrar navegador manualmente

Cuando termines de inspeccionar, simplemente cierra la ventana de Chrome.

---

## 📝 Lo próximo

Después de que me des el HTML del menú "Infractor y Sanción", podré:
1. Actualizar el XPath correcto
2. Hacer que TEST 02 también funcione
3. Generar reportes web completos

