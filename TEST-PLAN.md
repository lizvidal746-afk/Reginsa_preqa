# 📋 PLAN DE PRUEBAS - REGINSAQA

## Objetivo General

Validar la funcionalidad del sistema REGINSAQA en los módulos de:
1. Login de usuarios
2. Registro de administradores
3. Asignación de denuncias (Fase 2)
4. Presentación de reconsideraciones (Fase 3)

---

## Fase 1: LOGIN Y REGISTRO DE ADMINISTRADOR (ACTUAL)

### 1.1 TEST: Login Básico

**Objetivo:** Validar acceso al sistema

**Precondiciones:**
- Sistema disponible en https://reginsaqa.sunedu.gob.pe
- Credenciales válidas disponibles

**Pasos:**
1. Navegar a URL base
2. Ingresar usuario: `lizvidal`
3. Ingresar password: `QA1234510qa`
4. Hacer click en botón "Ingresar"
5. Verificar que la página cambió (URL y elementos visibles)

**Resultado Esperado:**
- ✅ Login exitoso
- ✅ URL ya no contiene `/login`
- ✅ Elementos de panel principal visibles

---

### 1.2 TEST: Agregar Administrador Único

**Objetivo:** Validar registro de un administrador con datos válidos

**Precondiciones:**
- Usuario autenticado
- Panel de administración accesible

**Pasos:**
1. Hacer click en botón "Agregar Administrador"
2. Llenar RUC: `20555555551` (11 dígitos)
3. Llenar Razón Social: `EMPRESA COMERCIAL S.A.C.` (máx 50 caracteres)
4. Nombre Comercial: Se completa automáticamente
5. Seleccionar Estado: `Licenciada`
6. Verificar que botón "Guardar" está habilitado
7. Hacer click en "Guardar"
8. Verificar mensaje de éxito
9. Verificar que ventana se cerró

**Resultado Esperado:**
- ✅ Ventana de formulario se abre
- ✅ Botón "Guardar" se habilita con datos completos
- ✅ Mensaje de éxito aparece
- ✅ Administrador aparece en tabla/lista

---

### 1.3 TEST: RUC Duplicado - Validar Error

**Objetivo:** Validar que no se permite registrar RUC duplicado

**Precondiciones:**
- Administrador con RUC `20555555551` ya registrado
- Usuario autenticado

**Pasos:**
1. Hacer click en "Agregar Administrador"
2. Ingresar RUC: `20555555551` (mismo anterior)
3. Ingresar Razón Social: `OTRA RAZON SOCIAL`
4. Seleccionar Estado: `Licenciada`
5. Hacer click en "Guardar"
6. Verificar mensaje de error

**Resultado Esperado:**
- ❌ Mensaje de error: "RUC ya registrado" o similar
- ❌ Administrador NO se guarda
- ❌ Formulario permanece abierto para corrección

---

### 1.4 TEST: Validación de Campos Obligatorios

**Objetivo:** Validar que botón Guardar solo se habilita con campos completos

**Precondiciones:**
- Formulario abierto
- Usuario autenticado

**Pasos:**
1. Abrir formulario "Agregar Administrador"
2. Verificar que botón "Guardar" está **DESHABILITADO** (vacío)
3. Ingresar solo RUC
4. Verificar estado del botón "Guardar"
5. Ingresar Razón Social
6. Verificar estado del botón "Guardar"
7. Seleccionar Estado
8. Verificar que botón "Guardar" está **HABILITADO**
9. Limpiar un campo
10. Verificar que botón vuelve a **DESHABILITADO**

**Resultado Esperado:**
- ✅ Botón inicia deshabilitado
- ✅ Se habilita solo cuando todos los campos están completos
- ✅ Se deshabilita si se elimina cualquier campo

---

### 1.5 TEST: Límite de Caracteres - Razón Social

**Objetivo:** Validar que Razón Social no excede 50 caracteres

**Precondiciones:**
- Formulario abierto
- Usuario autenticado

**Pasos:**
1. Abrir formulario "Agregar Administrador"
2. Intentar ingresar texto de 100+ caracteres en Razón Social
3. Verificar que se limita a 50 caracteres
4. O verificar que aparece mensaje de error

**Resultado Esperado:**
- ✅ Máximo 50 caracteres permitidos
- ✅ No se permite más de 50 caracteres
- ✅ Se muestra validación clara

---

### 1.6 TEST: RUC 11 Dígitos - Validación

**Objetivo:** Validar formato de RUC (exactamente 11 dígitos)

**Precondiciones:**
- Formulario abierto

**Pasos:**
1. Intentar ingresar RUC con menos de 11 dígitos (ej: `2055555555`)
2. Intentar ingresar RUC con más de 11 dígitos (ej: `205555555512`)
3. Intentar ingresar RUC con letras (ej: `2055555555A`)
4. Ingresar RUC válido (11 dígitos)

**Resultado Esperado:**
- ❌ No acepta menos de 11 dígitos
- ❌ No acepta más de 11 dígitos
- ❌ No acepta caracteres no numéricos
- ✅ Acepta exactamente 11 dígitos

---

## Fase 2: AGREGAR MÚLTIPLES ADMINISTRADORES

### 2.1 TEST: Registrar 5 Administradores (Datos Generados)

**Objetivo:** Registrar múltiples administradores con datos dinámicos únicos

**Precondiciones:**
- Usuario autenticado
- Datos generados automáticamente

**Pasos:**
1. Generar 5 registros con RUCs únicos
2. Para cada registro:
   - Abrir formulario
   - Ingresar RUC (único)
   - Ingresar Razón Social (diferente)
   - Seleccionar Estado: Licenciada
   - Guardar
   - Verificar éxito
3. Verificar que los 5 aparecen en la tabla

**Resultado Esperado:**
- ✅ Los 5 administradores se registran exitosamente
- ✅ Cada uno tiene RUC único
- ✅ Todos tienen Estado: Licenciada
- ✅ Aparecen en tabla/lista

---

## Fase 3: PARALELIZACIÓN (DOS USUARIOS)

### 3.1 TEST: Dos Usuarios Simultáneamente

**Objetivo:** Ejecutar tests en paralelo con 2 navegadores

**Precondiciones:**
- Docker Selenium Grid corriendo
- Chrome y Firefox disponibles

**Pasos:**
1. Ejecutar `npm run test:parallel`
2. Simultáneamente en 2 navegadores:
   - Usuario 1 en Chrome: Login + Agregar Admin
   - Usuario 2 en Firefox: Login + Agregar Admin

**Resultado Esperado:**
- ✅ Ambos tests se ejecutan simultáneamente
- ✅ Ambos logran agregar administradores
- ✅ Sin conflictos ni errores

---

## Fase 4: FLUJOS COMBINADOS (3 flujos diferentes)

*A definir cuando terminen las fases anteriores*

### Flujo 1: Admin → Denuncia Asignada
### Flujo 2: Admin → Denuncia → Reconsideración
### Flujo 3: Flujo Completo con Validaciones

---

## Estados a Probar (Después de Fase 1)

- [x] Licenciada (Fase 1)
- [ ] Activa (Fase 2)
- [ ] Inactiva (Fase 2)

---

## Reportes Esperados

Para cada ejecución:

1. **Screenshots** - Carpeta `reports/screenshots/`
   - Cada paso del test tiene screenshot
   - Nombres descriptivos con timestamp

2. **Logs** - Consola y archivo
   - Detalles de cada acción
   - Errores capturados

3. **Reporte HTML/Allure** - `reports/allure-report/`
   - Resumen ejecutivo
   - Gráficos de resultados
   - Detalles por test
   - Logs incrustados

---

## Criterios de Éxito

- ✅ Todos los tests de Fase 1 PASAN
- ✅ Screenshots capturados para cada paso
- ✅ Datos generados correctamente y únicos
- ✅ Botones se habilitan/deshabilitan correctamente
- ✅ Validaciones funcionan
- ✅ Reportes se generan
- ✅ Tests se ejecutan en paralelo

---

## Siguiente: Estructura de Tests Masivos

Una vez Fase 1 complete, expandiremos a:

- Múltiples usuarios simultáneamente
- 25+ administradores por usuario
- Diferentes estados (Licenciada, Activa, Inactiva)
- Validaciones por cada estado
- Reportes con videos de fallos

---

**Última actualización:** 16 Enero 2026  
**Responsable:** Liz Vidal  
**Estado:** EN DESARROLLO - Fase 1
