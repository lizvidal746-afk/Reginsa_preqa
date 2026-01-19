# 🔍 LOCALIZADORES EXTRADOS DEL HTML

Extraídos directamente del formulario "Agregar Administrado" de REGINSAQA

---

## 📋 Formulario: Agregar Administrado

### URL: https://reginsaqa.sunedu.gob.pe

---

## ✅ Campos Identificados

### 1. INPUT: RUC
```javascript
id="ruc"
type="text"
maxlength="11"
formcontrolname="ruc"
Validación: Campo obligatorio (small.p-error)
```

**Localizador en Selenium:**
```javascript
By.id('ruc')
```

---

### 2. INPUT: Razón Social
```javascript
id="razon"
type="text"
maxlength="100"  // ⚠️ IMPORTANTE: 100 caracteres, NO 50
formcontrolname="razonSocial"
Validación: Campo obligatorio
```

**Localizador en Selenium:**
```javascript
By.id('razon')
```

---

### 3. INPUT: Nombre Comercial
```javascript
id="comercial"
type="text"
maxlength="100"
formcontrolname="nombreComercial"
Validación: Campo obligatorio
```

**Localizador en Selenium:**
```javascript
By.id('comercial')
```

---

### 4. DROPDOWN: Estado
```javascript
id="estado"
Tipo: p-dropdown (PrimeNG - No es select HTML normal)
formcontrolname="idEstado"
optionvalue="IdEstado"
optionlabel="DescripcionEstado"
placeholder="Seleccione"
Validación: "Selecciona un estado." (small.p-error)
```

**Localizador en Selenium:**
```javascript
By.id('estado')
```

**Para seleccionar opción (después de click):**
```javascript
By.xpath("//li[contains(text(), 'Licenciada')]")
By.xpath("//li[contains(text(), 'Activa')]")
By.xpath("//li[contains(text(), 'Inactiva')]")
```

---

### 5. BOTÓN: Cancelar
```javascript
pbutton
label="Cancelar"
icon="pi pi-times"
Tipo: p-button (PrimeNG)
```

**Localizador en Selenium:**
```javascript
By.xpath("//button[contains(@label, 'Cancelar')]")
// O más específico:
By.xpath("//button[@pbutton and contains(., 'Cancelar')]")
```

---

### 6. BOTÓN: Guardar
```javascript
pbutton
label="Guardar"
icon="pi pi-check"
Tipo: p-button (PrimeNG)
Estado: disabled="true" (hasta que todos los campos estén completos)
```

**Localizador en Selenium:**
```javascript
By.xpath("//button[contains(@label, 'Guardar')]")
// O más específico:
By.xpath("//button[@pbutton and contains(., 'Guardar')]")
```

---

## 📊 Validaciones del Formulario

| Campo | Tipo | Max Char | Obligatorio | Validación |
|-------|------|----------|-------------|-----------|
| RUC | Text | 11 | ✅ Sí | 11 dígitos exactos |
| Razón Social | Text | 100 | ✅ Sí | Máximo 100 caracteres |
| Nombre Comercial | Text | 100 | ✅ Sí | Máximo 100 caracteres |
| Estado | Dropdown | - | ✅ Sí | Debe seleccionar una opción |

---

## 🎯 Comportamiento del Formulario

### Estados del Botón Guardar

| Condición | Estado del Botón |
|-----------|------------------|
| Formulario vacío | `disabled="true"` |
| RUC ingresado | `disabled="true"` |
| RUC + Razón Social | `disabled="true"` |
| Todos los campos completos | `enabled` ✅ |
| Falta un campo | `disabled="true"` |

### Mensajes de Error

```javascript
// Validación por campo
small.p-error → "Campo obligatorio."

// Error de RUC duplicado (después de guardar)
// Verificar en toast/notificación

// Éxito al guardar
// Verificar en toast/notificación o cierre de modal
```

---

## 🧪 Estructura Usada en Tests

```javascript
// Page Object AdministradorPage.js
get inputRuc() { return By.id('ruc'); }
get inputRazonSocial() { return By.id('razon'); }
get inputNombreComercial() { return By.id('comercial'); }
get selectEstado() { return By.id('estado'); }
get buttonGuardar() { return By.xpath("//button[contains(@label, 'Guardar')]"); }
get buttonCancelar() { return By.xpath("//button[contains(@label, 'Cancelar')]"); }
```

---

## 📱 Framework Usado

- **Componentes UI:** PrimeNG (p-dropdown, p-button, p-toast)
- **Validaciones:** Angular Reactive Forms
- **Límites:** maxlength en inputs

---

## 🚀 Cambios Realizados en el Código

### 1. AdministradorPage.js
- ✅ Actualizados todos los localizadores con IDs reales
- ✅ Adaptado selector de estado para PrimeNG dropdown
- ✅ Método mejorado para seleccionar opciones del dropdown

### 2. DataGenerator.js
- ✅ Actualizado límite de Razón Social a 100 caracteres (no 50)
- ✅ Actualizada validación de Razón Social a 100 caracteres

### 3. Tests (02-add-admin.test.js)
- ✅ Actualizado TEST 2.4 para validar límite de 100 caracteres
- ✅ Agregado import de `By` para acceder a elementos directamente

---

## ✅ Verificación Final

- [x] RUC: `id="ruc"` - ✅ CORRECTO
- [x] Razón Social: `id="razon"` - ✅ CORRECTO (NO id="inputRazonSocial")
- [x] Nombre Comercial: `id="comercial"` - ✅ CORRECTO
- [x] Estado: `id="estado"` - ✅ CORRECTO (PrimeNG dropdown)
- [x] Botón Guardar: `label="Guardar"` - ✅ CORRECTO
- [x] Botón Cancelar: `label="Cancelar"` - ✅ CORRECTO
- [x] Límite Razón Social: 100 caracteres - ✅ CORRECTO

---

## 📝 Notas Importantes

1. **PrimeNG Components:** El formulario usa PrimeNG, no HTML puro
   - Dropdown requiere click especial para abrir
   - Buttons usan @label en lugar de texto dentro

2. **Límites:** 
   - RUC: **11 dígitos exactos**
   - Razón Social: **100 caracteres máximo** (NO 50)
   - Nombre Comercial: **100 caracteres máximo**

3. **Validaciones:**
   - Todos los campos son obligatorios
   - Botón Guardar solo se habilita cuando todos están llenos
   - RUC duplicado genera error (validar después de guardar)

---

**Fecha:** 16 Enero 2026  
**Página:** REGINSAQA - Agregar Administrado  
**Estado:** ✅ ACTUALIZADO CON HTML REAL
