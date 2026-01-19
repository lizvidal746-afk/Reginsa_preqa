# Guía Rápida de Inicio

## ✅ ¿Ya instalaste todo?

### 1. Instalar Node.js

- Descargar desde: https://nodejs.org/ (versión 18+)
- Instalar normalmente
- Verificar: `node --version`

### 2. Instalar Docker Desktop

- Descargar desde: https://www.docker.com/products/docker-desktop
- Instalar normalmente
- Iniciar Docker Desktop

### 3. Instalar dependencias del proyecto

```bash
cd d:\SUNEDU\SELENIUM\reginsaqa-automation
npm install
```

---

## 🚀 Ejecutar Tests (Paso a Paso)

### PASO 1: Iniciar Selenium Grid

```bash
npm run docker:up
```

Esperar a que aparezca:
```
✅ selenium-hub started
✅ selenium-chrome started
✅ selenium-firefox started
```

### PASO 2: Ejecutar tests

**Solo Login:**
```bash
npm run test:login
```

**Solo Agregar Admin:**
```bash
npm run test:admin
```

**Todos los tests:**
```bash
npm test
```

---

## 📝 Notas IMPORTANTES

### ⚠️ ANTES DE EJECUTAR: Ajustar Localizadores

Los localizadores de elementos están basados en suposiciones del HTML.  
**NECESITAS ACTUALIZARLOS** según el HTML real de la página.

**Archivos a actualizar:**

1. **`src/pages/LoginPage.js`**
   - Busca: `// Ajusta` en comentarios
   - ID del input usuario
   - ID del input contraseña
   - XPath del botón Login

2. **`src/pages/AdministradorPage.js`**
   - Busca: `// Ajusta` en comentarios
   - ID del input RUC
   - ID del input Razón Social
   - ID del input Nombre Comercial
   - ID del select Estado
   - XPath del botón Guardar

### 🔍 Cómo Obtener los Localizadores

1. Abrir página en navegador
2. Hacer F12 (Developer Tools)
3. Hacer click derecho en elemento → "Inspect" o "Inspeccionar"
4. En el HTML, buscar el `id` o `name`
5. O copiar el XPath (click derecho → Copy XPath)
6. Reemplazar en el código

### ✏️ Ejemplo de Cambio

**Antes (incorrecto):**
```javascript
get inputRuc() {
  return By.id('inputRuc');  // ← Cambiar esto
}
```

**Después (correcto, si es `id="ruc"`)::**
```javascript
get inputRuc() {
  return By.id('ruc');  // ← Actualizado
}
```

---

## 🧪 Prueba Rápida

Si no quieres ajustar localizadores aún, puedes hacer una prueba simple:

```bash
# Solo verificar que Docker funciona
npm run docker:up

# En otra terminal
npm run test:login
```

Si fallan, es porque los localizadores no coinciden.  
Ajusta según pasos arriba.

---

## 📊 Ver Reportes

Después de ejecutar tests:

```bash
npm run allure:report
```

Se abrirá navegador con reporte visual

---

## 🆘 Solucionar Problemas

### Docker no inicia

```bash
# Verificar que Docker Desktop está abierto
docker ps  # Debería responder

# Si no responde, abrir Docker Desktop
```

### Tests fallan con "elemento no encontrado"

→ Ajustar localizadores en Page Objects

### Tests fallan con "timeout"

→ Aumentar tiempos en `.env`:
```env
EXPLICIT_WAIT=20000  # Aumentar de 15000 a 20000
```

---

## ✅ Checklist Antes de Comenzar

- [ ] Node.js instalado (`node --version` retorna versión)
- [ ] Docker Desktop corriendo
- [ ] Proyecto clonado en `d:\SUNEDU\SELENIUM\reginsaqa-automation`
- [ ] `npm install` ejecutado sin errores
- [ ] `.env` creado desde `.env.example`
- [ ] Localizadores ajustados en Page Objects
- [ ] `npm run docker:up` ejecutado (contenedores corriendo)
- [ ] Tests listos: `npm run test:login`

---

## 🎯 Próximo Paso

Ejecuta:
```bash
npm run test:login
```

Y reporta si funciona o qué error sale.

---

**¿Necesitas ayuda?** Revisa los logs o reporta el error exacto.
