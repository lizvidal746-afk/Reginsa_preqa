# ✅ PRÓXIMOS PASOS - Ejecución de Tests

## 🎯 Estado Actual

✅ Proyecto creado desde cero  
✅ Estructura profesional implementada  
✅ Localizadores extraídos del HTML REAL  
✅ Tests listos para ejecutar  

---

## 🚀 PASO 1: Preparar el Entorno

### 1.1 Instalar dependencias

```bash
cd d:\SUNEDU\SELENIUM\reginsaqa-automation
npm install
```

**Esperar a que termine sin errores**

### 1.2 Copiar .env

```bash
copy .env.example .env
```

### 1.3 Verificar contenido .env

Abrir `d:\SUNEDU\SELENIUM\reginsaqa-automation\.env`

Debe contener:
```env
BASE_URL=https://reginsaqa.sunedu.gob.pe
LOGIN_USER=lizvidal
LOGIN_PASSWORD=QA1234510qa
SELENIUM_GRID_URL=http://localhost:4444/wd/hub
BROWSER=chrome
```

---

## 🐳 PASO 2: Iniciar Docker Selenium Grid

### 2.1 Verificar que Docker Desktop está corriendo

- Abrir Docker Desktop (si no está abierto)
- Esperar a que aparezca el ícono en barra de tareas

### 2.2 Iniciar Selenium Grid

Desde terminal (en la carpeta del proyecto):

```bash
npm run docker:up
```

**Debe mostrar:**
```
Creating selenium-hub ... done
Creating selenium-chrome ... done
Creating selenium-firefox ... done
```

### 2.3 Verificar que está corriendo

```bash
docker ps
```

**Debe mostrar 3 contenedores:**
- selenium-hub
- selenium-chrome
- selenium-firefox

---

## 🧪 PASO 3: Ejecutar Primer Test (Login)

### 3.1 Ejecutar

```bash
npm run test:login
```

**Esperado:**
- Se abre navegador Chrome
- Ingresa usuario: `lizvidal`
- Ingresa contraseña: `QA1234510qa`
- Hace click en botón Ingresar
- Valida login exitoso
- Se cierra navegador
- Terminal muestra: `passing` o `failing`

### 3.2 Si falla

**Verificar:**
1. ¿Docker está corriendo? → `docker ps`
2. ¿Base URL es correcta? → Verificar `.env`
3. ¿Credenciales son correctas? → `lizvidal` / `QA1234510qa`
4. ¿Página está disponible? → Abrir en navegador manualmente

---

## 📝 PASO 4: Ejecutar Test de Admin

### 4.1 Ejecutar

```bash
npm run test:admin
```

**Esperado:**
- Se abre navegador
- Hace login
- Abre formulario "Agregar Administrado"
- Ejecuta 4 tests:
  - TEST 2.1: Agregar admin exitoso ✅
  - TEST 2.2: RUC duplicado error ❌
  - TEST 2.3: Botón habilitarse/deshabilitarse ✅
  - TEST 2.4: Límite de 100 caracteres 📝

### 4.2 Si falla

**Problema típico: Elemento no encontrado**

Solución:
1. Abrir página manualmente
2. Verificar que el botón "Agregar Administrado" existe
3. Si IDs son diferentes, avisar para actualizar

---

## 📊 PASO 5: Ver Reportes

### 5.1 Screenshots

Los screenshots se guardan en:
```
d:\SUNEDU\SELENIUM\reginsaqa-automation\reports\screenshots\
```

Cada test genera screenshots de cada paso

### 5.2 Reporte Allure (Opcional)

```bash
npm run allure:report
```

Se abrirá navegador con reporte visual

---

## 🎯 CHECKLIST DE EJECUCIÓN

### Antes de ejecutar
- [ ] Node.js instalado (`node --version` responde)
- [ ] Docker Desktop instalado y abierto
- [ ] Proyecto clonado en `d:\SUNEDU\SELENIUM\reginsaqa-automation`
- [ ] `npm install` completado sin errores
- [ ] `.env` creado y contiene credenciales correctas
- [ ] `npm run docker:up` ejecutado y 3 contenedores corriendo

### Ejecución
- [ ] `npm run test:login` ejecutado
- [ ] Login test ✅ o ❌ (reportar si falla)
- [ ] `npm run test:admin` ejecutado
- [ ] Admin tests ✅✅✅📝 (reportar si fallan)

### Después de ejecutar
- [ ] Screenshots generados en `reports/screenshots/`
- [ ] Logs visibles en terminal
- [ ] Todos los tests reportados (pasos o fallos)

---

## ⚠️ NOTAS IMPORTANTES

### 1. Cambios en el Código

Se han actualizado con datos REALES del HTML:

```javascript
// ✅ CORRECTO (IDs del HTML real)
By.id('ruc')        // input#ruc
By.id('razon')      // input#razon (NO inputRazonSocial)
By.id('comercial')  // input#comercial
By.id('estado')     // p-dropdown#estado (PrimeNG)
```

### 2. Límites de Caracteres

**IMPORTANTE:** El HTML dice **100 caracteres**, no 50

```
maxlength="100"
```

Esto ya está corregido en:
- DataGenerator.js
- TEST 2.4
- Documentación

### 3. Primeros Tests

Son tests de **validación de formulario**, no de flujo completo:
- Login básico
- Agregar admin con datos válidos
- Validar errores
- Validar límites

---

## 📋 Qué Reportar Después de Cada Ejecución

### Si TODO pasó ✅
```
✅ TEST 01: LOGIN - 2/2 PASADOS
✅ TEST 02: ADMIN - 4/4 PASADOS
📸 Screenshots: 20+ generados
🕐 Tiempo total: X minutos
```

### Si Algo falló ❌
```
❌ TEST XX - Elemento no encontrado
   Localizador buscado: #xyz
   Página: https://...
   Error exacto: [copiar del terminal]
```

---

## 🎁 Bonus: Visualizar Tests

Después de cada ejecución, los screenshots están en:
```
d:\SUNEDU\SELENIUM\reginsaqa-automation\reports\screenshots\
```

Puedes abrirlos para ver exactamente qué hace cada test

---

## ✅ Listo para Comenzar?

### Comando para ejecutar TODOS los tests:

```bash
npm test
```

### Comando para ejecutar Solo Login:

```bash
npm run test:login
```

### Comando para ejecutar Solo Admin:

```bash
npm run test:admin
```

### Comando para ejecutar en PARALELO (2 browsers):

```bash
npm run test:parallel
```

---

## 📞 Si Algo No Funciona

**Pasos para reportar:**

1. Copiar el error exacto del terminal
2. Decir qué comando ejecutaste
3. Mencionar en qué paso falló
4. Captura de pantalla si es posible

---

**¿Listo para comenzar?** 🚀

Ejecuta:
```bash
npm run test:login
```

Y cuéntame qué pasa 👇
