# 📁 Estructura del Proyecto - reginsaqa-automation

```
reginsaqa-automation/
│
├── 📄 package.json                    ← Dependencias y scripts npm
├── 📄 package-lock.json              ← Versiones exactas
├── 📄 .env                           ← Variables de entorno (usuario, contraseña)
├── 📄 .env.example                   ← Plantilla de .env
├── 📄 docker-compose.yml             ← Configuración Docker Selenium Grid
│
├── 📁 src/
│   ├── 📁 pages/
│   │   ├── BasePage.js               ← Clase base con 30+ métodos reutilizables
│   │   ├── LoginPage.js              ← Flujo LOGIN (validar Reginsa → Acceder → Form)
│   │   ├── InfractorPage.js          ← Flujo NAVEGAR A "Infractor y Sanción"
│   │   └── AdministradoPage.js       ← Flujo AGREGAR ADMINISTRADO
│   │
│   ├── 📁 helpers/
│   │   ├── data-generator.js         ← Genera RUCs y datos únicos
│   │   ├── common.js                 ← Funciones comunes
│   │   └── assertions.js             ← Validaciones personalizadas
│   │
│   └── 📁 config/
│       └── environments.js            ← Carga variables del .env
│
├── 📁 tests/
│   ├── 01-login.test.js              ← TEST 01: Login (2 test cases)
│   └── 02-add-administrado.test.js   ← TEST 02: Administrado (4 test cases)
│
├── 📁 data/
│   ├── users.json                    ← Usuarios de prueba
│   └── test-data.json                ← Datos estáticos
│
├── 📁 reports/
│   └── allure-results/               ← Reportes automáticos (generado)
│
├── 📁 reginsa-docs/
│   ├── README.md
│   ├── TEST-PLAN.md
│   ├── QUICKSTART.md
│   ├── LOCALIZADORES-EXTRAIDOS.md
│   └── ... (documentación)
│
└── 📁 node_modules/                  ← Dependencias instaladas (NO editar)
```

---

## 🎯 Qué hace cada parte:

### **src/pages/ (Lo más importante)**
- **BasePage.js**: Métodos comunes (click, type, wait, screenshot, etc.)
- **LoginPage.js**: 
  - `validateSistemaReginsa()` - Valida label
  - `clickAcceder()` - Click botón
  - `performCompleteLogin()` - LOGIN COMPLETO paso a paso
- **InfractorPage.js**: 
  - `goToInfractorySancionPage()` - Navega al módulo
  - Reutilizable para todos los tests
- **AdministradoPage.js**:
  - `agregarAdministradoCompleto()` - ADMINISTRADO COMPLETO paso a paso

### **tests/ (Los tests)**
- **01-login.test.js**: TEST 1.1 y 1.2
- **02-add-administrado.test.js**: TEST 2.1, 2.2, 2.3, 2.4

### **data/ (Datos de prueba)**
- Credenciales
- Datos estáticos

---

## 🐳 PASO 4: Docker - ¿Qué hacer?

Ya que ya ejecutaste Docker:

### Opción A: Limpiar y empezar (RECOMENDADO)

```bash
# Parar todo
docker-compose down

# Limpiar volúmenes
docker volume prune

# Levantar de nuevo (limpio)
docker-compose up -d
```

### Opción B: Solo verificar que esté corriendo

```bash
docker ps
```

Deberías ver:
- selenium-hub (RUNNING)
- chrome (RUNNING)  
- firefox (RUNNING)

Si están corriendo → ✅ Listo, no necesitas hacer nada más

---

## ✅ PASO 5: Instalar dependencias

```bash
npm install
```

---

## 🧪 PASO 6: Ejecutar los tests

```bash
npm test
```

O tests específicos:

```bash
npm run test:login     # Solo TEST 01
npm run test:admin     # Solo TEST 02
```

---

## 📊 Resumen de Ubicaciones

| Qué | Dónde |
|-----|-------|
| Código | `src/pages/` |
| Tests | `tests/` |
| Documentación | `reginsa-docs/` |
| Variables | `.env` |
| Docker | `docker-compose.yml` |
| Scripts npm | `package.json` |

---

**¿Ahora está claro? Haz:**

1. ✅ Borrar `selenium-grid-demo-main`
2. ✅ Abrir `reginsaqa-automation` 
3. ✅ Limpiar Docker (`docker-compose down`)
4. ✅ Instalar (`npm install`)
5. ✅ Levantar Docker (`docker-compose up -d`)
6. ✅ Ejecutar tests (`npm test`)

Dime qué resultado ves en cada paso. 👍
