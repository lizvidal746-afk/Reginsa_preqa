# 🤖 REGINSAQA Automation Tests

**Automatización de pruebas para el sistema REGINSAQA usando Selenium Grid + Docker + Mocha**

Proyecto profesional, mantenible y reutilizable basado en best practices de automatización.

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [Tests Disponibles](#tests-disponibles)

---

## ✨ Características

✅ **Page Object Model (POM)** - Estructura escalable y mantenible  
✅ **Selenium Grid + Docker** - Ejecución paralela en múltiples navegadores  
✅ **Datos Dinámicos** - Generador de datos ficticios para tests  
✅ **Reportes Detallados** - Screenshots automáticos de cada paso  
✅ **CI/CD Listo** - Integración con GitHub Actions  
✅ **Mocha + Chai** - Framework y assertions profesionales  

---

## 🛠 Tecnologías

```
✅ Node.js (18+)
✅ Selenium WebDriver 4.15
✅ Mocha (Framework de pruebas)
✅ Chai (Assertions)
✅ Docker (Selenium Grid)
✅ Playwright (Grabación de scripts)
✅ Allure Reports (Reportes)
```

---

## 📁 Estructura del Proyecto

```
reginsaqa-automation/
│
├── 📁 src/
│   ├── pages/              # Page Object Model
│   │   ├── BasePage.js     # Clase base reutilizable
│   │   ├── LoginPage.js    # Página de login
│   │   └── AdministradorPage.js  # Agregar administrador
│   │
│   ├── helpers/            # Funciones de utilidad
│   │   ├── data-generator.js    # Generar datos ficticios
│   │   ├── common.js             # Funciones comunes
│   │   └── assertions.js         # Validaciones personalizadas
│   │
│   └── utils/              # Utilidades
│       ├── logger.js
│       └── reporter.js
│
├── 📁 config/              # Configuración
│   ├── environments.js     # QA, Producción, Dev
│   └── browser-config.js   # Configuración de navegadores
│
├── 📁 data/                # Datos de prueba
│   ├── users.json          # Usuarios
│   └── test-data.json      # Datos estáticos
│
├── 📁 tests/               # Tests
│   ├── 01-login.test.js           # Login tests
│   ├── 02-add-admin.test.js       # Agregar admin
│   └── 03-flow-complete.test.js   # Flujos completos
│
├── 📁 reports/             # Reportes generados
│   ├── screenshots/
│   ├── videos/
│   └── allure-results/
│
├── docker-compose.yml      # Selenium Grid
├── package.json
├── .env.example
└── README.md
```

---

## 🚀 Instalación

### 1️⃣ Clonar el repositorio

```bash
cd d:\SUNEDU\SELENIUM
git clone <url-repo> reginsaqa-automation
cd reginsaqa-automation
```

### 2️⃣ Instalar dependencias

```bash
npm install
```

### 3️⃣ Copiar archivo .env

```bash
copy .env.example .env
```

### 4️⃣ Iniciar Docker Selenium Grid

```bash
npm run docker:up
```

Verificar que está running:
```bash
docker ps
```

---

## ⚙️ Configuración

### Variables de Entorno (.env)

```env
# Base URL
BASE_URL=https://reginsaqa.sunedu.gob.pe

# Credenciales
LOGIN_USER=lizvidal
LOGIN_PASSWORD=QA1234510qa

# Selenium Grid
SELENIUM_GRID_URL=http://localhost:4444/wd/hub
BROWSER=chrome            # chrome, firefox
HEADLESS=false            # true, false

# Timeouts
IMPLICIT_WAIT=10000       # milisegundos
EXPLICIT_WAIT=15000
PAGE_LOAD_TIMEOUT=30000

# Reportes
TAKE_SCREENSHOTS=true
TAKE_VIDEOS=true
LOG_LEVEL=info
```

---

## 📖 Uso

### Ejecutar todos los tests

```bash
npm test
```

### Ejecutar test específico

```bash
# Solo Login
npm run test:login

# Solo Agregar Admin
npm run test:admin

# Con reportes Allure
npm run test:allure
```

### Ejecutar en Paralelo (2 navegadores)

```bash
npm run test:parallel
```

### Ver reportes Allure

```bash
npm run allure:report
```

---

## ✅ Tests Disponibles

### Test 1: LOGIN (`01-login.test.js`)

Valida el acceso al sistema REGINSAQA

```
✅ Debe realizar login exitosamente con credenciales válidas
❌ Debe mostrar error con contraseña incorrecta
```

**Ejecutar:**
```bash
npm run test:login
```

### Test 2: AGREGAR ADMINISTRADOR (`02-add-admin.test.js`)

Valida la funcionalidad de registro de administradores

```
✅ TEST 2.1: Agregar administrador con todos los campos válidos
❌ TEST 2.2: Validar error cuando RUC es duplicado
✅ TEST 2.3: Botón Guardar solo se habilita con campos completos
📝 TEST 2.4: Validar límite de caracteres en Razón Social (50 caracteres)
```

**Ejecutar:**
```bash
npm run test:admin
```

**Campos validados:**
- RUC: 11 dígitos fijos (ID: `ruc`)
- Razón Social: máximo 100 caracteres (ID: `razon`) - ✅ ACTUALIZADO
- Nombre Comercial: máximo 100 caracteres (ID: `comercial`)
- Estado: Dropdown PrimeNG (ID: `estado`) - ✅ ACTUALIZADO

**Validaciones:**
- Botón Guardar solo activo con todos los campos
- RUC duplicado muestra mensaje de error
- Guardado exitoso cierra ventana y muestra mensaje
- Límite de 100 caracteres en Razón Social

**📋 Ver [LOCALIZADORES-EXTRAIDOS.md](LOCALIZADORES-EXTRAIDOS.md) para detalles del HTML extrado y todos los localizadores exactos.**

---

## 📊 Genera de Datos

El generador automático crea datos ficticios y únicos:

```javascript
const DataGenerator = require('./src/helpers/data-generator');

// Generar RUC único (11 dígitos)
const ruc = DataGenerator.genera100 caracteres según HTML

// Generar razón social (máximo 50 caracteres)
const razonSocial = DataGenerator.generarRazonSocial();

// Generar 5 registros completos y únicos
const registros = DataGenerator.generarRegistros(5);
```

---

## 🎯 Page Object Model

Uso del patrón POM para mejor mantenimiento:

```javascript
// Crear instancia de página
const loginPage = new LoginPage(driver);

// Usar métodos del PO
await loginPage.performLogin('usuario', 'contraseña');
const mensaje = await loginPage.getErrorMessage();
```

---

## 📸 Screenshots

Los screenshots se guardan automáticamente en:
```
reports/screenshots/
```

Cada paso del test captura una imagen con timestamp

---

## 🐳 Docker Selenium Grid

Servicios incluidos:

- **Selenium Hub** - Coordinador (puerto 4444)
- **Chrome Node** - Navegador Chrome (puerto 5900)
- **Firefox Node** - Navegador Firefox (puerto 5901)

Ver logs:
```bash
npm run docker:logs
```

Detener:
```bash
npm run docker:down
```

---

## 🔄 Próximos Pasos

1. **Fase 2:** Agregar tests para Denuncias
2. **Fase 3:** Agregar tests para Reconsideración
3. **Fase 4:** Tests de flujos combinados (3 flujos diferentes)
4. **Fase 5:** Paralelización de múltiples usuarios
5. **Fase 6:** Generación de datos masivos (25+ registros)

---

## 📝 Notas Importantes

### Localizadores a Ajustar

Los siguientes localizadores necesitan ser ajustados según el HTML real de la página:

En `src/pages/LoginPage.js`:
- `#username` - Input de usuario
- `#password` - Input de contraseña
- Botón "Ingresar"

En `src/pages/AdministradorPage.js`:
- `#ruc` - Input de RUC ✅ CONFIRMADO
- `#razon` - Input de Razón Social ✅ CONFIRMADO
- `#comercial` - Input de Nombre Comercial ✅ CONFIRMADO
- `#estado` - Dropdown PrimeNG de Estado ✅ CONFIRMADO

### Obtener Localizadores

1. Abrir la página en navegador
2. F12 para Developer Tools
3. Click derecho en elemento → Inspect
4. Copiar XPath o ID/class

### Actualizar en Código

Busca "Ajusta" en comentarios del código para saber qué cambiar

---

## 👨‍💻 Autor

**Liz Vidal**

---

## 📄 Licencia

MIT

---

## 📞 Soporte

Para problemas o sugerencias, crear un issue en el repositorio.

---

**Última actualización:** 16 Enero 2026  
**Versión:** 1.0.0
