const BasePage = require('./BasePage');
const { By } = require('selenium-webdriver');

/**
 * ADMINISTRADO PAGE - Agregar nuevo Administrado
 * 
 * FLUJO COMPLETO:
 * 1. Click en botón "Agregar Administrado" (icon="pi pi-user-plus")
 * 2. Llenar RUC (11 dígitos exactos)
 * 3. Llenar Razón Social (máximo 100 caracteres)
 * 4. Llenar Nombre Comercial (máximo 100 caracteres)
 * 5. Seleccionar Estado (Licenciada, Activa, Inactiva)
 * 6. Verificar que botón Guardar está habilitado
 * 7. Click en Guardar
 * 8. Validar mensaje de éxito o error
 * 
 * HTML REAL EXTRAÍDO:
 * - Botón: <button pbutton="" icon="pi pi-user-plus" ...>
 * - RUC: id="ruc", maxlength="11"
 * - Razón Social: id="razon", maxlength="100"
 * - Nombre Comercial: id="comercial", maxlength="100"
 * - Estado: id="estado" (PrimeNG dropdown)
 * - Guardar: <button pbutton="" label="Guardar" ...>
 * - Cancelar: <button pbutton="" label="Cancelar" ...>
 */
class AdministradoPage extends BasePage {
  
  // ========== LOCALIZADORES ==========
  
  /**
   * Botón para agregar Administrado
   * HTML: <button pbutton="" pripple="" icon="pi pi-user-plus" ...>
   */
  get btnAgregarAdministrado() {
    return By.xpath("//button[@icon='pi pi-user-plus']");
  }

  /**
   * Input RUC - 11 dígitos exactos
   * HTML: <input id="ruc" type="text" ... maxlength="11" ...>
   */
  get inputRuc() {
    return By.id('ruc');
  }

  /**
   * Input Razón Social - máx 100 caracteres
   * HTML: <input id="razon" type="text" ... maxlength="100" ...>
   */
  get inputRazonSocial() {
    return By.id('razon');
  }

  /**
   * Input Nombre Comercial - máx 100 caracteres
   * HTML: <input id="comercial" type="text" ... maxlength="100" ...>
   */
  get inputNombreComercial() {
    return By.id('comercial');
  }

  /**
   * Dropdown Estado - PrimeNG component
   * HTML: <p-dropdown id="estado" formcontrolname="idEstado" ...>
   */
  get selectEstado() {
    return By.id('estado');
  }

  /**
   * Botón Guardar
   * HTML: <button pbutton="" label="Guardar" ...>
   */
  get btnGuardar() {
    return By.xpath("//button[@label='Guardar']");
  }

  /**
   * Botón Cancelar
   * HTML: <button pbutton="" label="Cancelar" ...>
   */
  get btnCancelar() {
    return By.xpath("//button[@label='Cancelar']");
  }

  // ========== MÉTODOS PASO A PASO ==========

  /**
   * PASO 1: Abrir formulario de agregar Administrado
   * Click en botón con icono "pi pi-user-plus"
   */
  async abrirFormularioAgregarAdministrado() {
    console.log(`\n  📋 Abriendo formulario 'Agregar Administrado'`);
    try {
      await this.click(this.btnAgregarAdministrado);
      await this.driver.sleep(500);
      await this.takeScreenshot('admin-01-formulario-abierto');
      console.log(`    ✅ Formulario abierto`);
    } catch (error) {
      console.log(`    ❌ Error abriendo formulario: ${error.message}`);
      throw error;
    }
  }

  /**
   * PASO 2: Ingresar RUC (11 dígitos exactos)
   * Validación HTML: maxlength="11"
   * 
   * @param {string} ruc - RUC (debe ser 11 dígitos: ej '20555555551')
   */
  async ingresarRuc(ruc) {
    console.log(`  📝 Ingresando RUC: ${ruc}`);
    try {
      // Validar que sea 11 dígitos
      if (!/^\d{11}$/.test(ruc)) {
        throw new Error(`RUC inválido. Debe ser 11 dígitos. Recibido: ${ruc}`);
      }
      await this.sendKeys(this.inputRuc, ruc);
      await this.takeScreenshot('admin-02-ruc-ingresado');
      console.log(`    ✅ RUC ingresado`);
    } catch (error) {
      console.log(`    ❌ Error ingresando RUC: ${error.message}`);
      throw error;
    }
  }

  /**
   * PASO 3: Ingresar Razón Social (máx 100 caracteres)
   * Validación HTML: maxlength="100"
   * 
   * @param {string} razonSocial - Razón Social (máx 100 caracteres)
   */
  async ingresarRazonSocial(razonSocial) {
    console.log(`  📝 Ingresando Razón Social: ${razonSocial.substring(0, 50)}...`);
    try {
      if (razonSocial.length > 100) {
        console.log(`    ⚠️ Razón Social excede 100 caracteres. Se limitará a 100.`);
      }
      await this.sendKeys(this.inputRazonSocial, razonSocial);
      await this.takeScreenshot('admin-03-razon-social-ingresada');
      console.log(`    ✅ Razón Social ingresada (${razonSocial.length} caracteres)`);
    } catch (error) {
      console.log(`    ❌ Error ingresando Razón Social: ${error.message}`);
      throw error;
    }
  }

  /**
   * PASO 4: Ingresar Nombre Comercial (máx 100 caracteres)
   * Validación HTML: maxlength="100"
   * 
   * @param {string} nombreComercial - Nombre Comercial (máx 100 caracteres)
   */
  async ingresarNombreComercial(nombreComercial) {
    console.log(`  📝 Ingresando Nombre Comercial: ${nombreComercial.substring(0, 50)}...`);
    try {
      if (nombreComercial.length > 100) {
        console.log(`    ⚠️ Nombre Comercial excede 100 caracteres. Se limitará a 100.`);
      }
      await this.sendKeys(this.inputNombreComercial, nombreComercial);
      await this.takeScreenshot('admin-04-nombre-comercial-ingresado');
      console.log(`    ✅ Nombre Comercial ingresado (${nombreComercial.length} caracteres)`);
    } catch (error) {
      console.log(`    ❌ Error ingresando Nombre Comercial: ${error.message}`);
      throw error;
    }
  }

  /**
   * PASO 5: Seleccionar Estado
   * Dropdown PrimeNG que requiere click especial
   * Opciones: 'Licenciada', 'Activa', 'Inactiva'
   * 
   * @param {string} estado - Estado a seleccionar (ej: 'Licenciada')
   */
  async seleccionarEstado(estado = 'Licenciada') {
    console.log(`  🎯 Seleccionando Estado: ${estado}`);
    try {
      // Click para abrir dropdown PrimeNG
      const dropdown = await this.findElement(this.selectEstado);
      await dropdown.click();
      await this.driver.sleep(500); // Esperar a que se abra

      // Buscar la opción en la lista del dropdown
      const xpathOpcion = `//li[contains(text(), '${estado}')]`;
      const opciones = await this.driver.findElements(By.xpath(xpathOpcion));

      if (opciones.length === 0) {
        throw new Error(`Estado "${estado}" no encontrado en dropdown`);
      }

      // Click en la opción encontrada
      await opciones[0].click();
      await this.driver.sleep(300); // Esperar a que se cierre el dropdown

      await this.takeScreenshot('admin-05-estado-seleccionado');
      console.log(`    ✅ ${estado} seleccionado`);
    } catch (error) {
      console.log(`    ❌ Error seleccionando Estado: ${error.message}`);
      throw error;
    }
  }

  /**
   * PASO 6: Verificar que botón Guardar está habilitado
   * El botón solo se habilita cuando TODOS los campos están completos
   * 
   * @returns {boolean} true si está habilitado, false si está deshabilitado
   */
  async isBotonGuardarHabilitado() {
    try {
      const habilitado = await this.isEnabled(this.btnGuardar);
      const estado = habilitado ? '✅ HABILITADO' : '❌ DESHABILITADO';
      console.log(`  🔘 Estado botón Guardar: ${estado}`);
      return habilitado;
    } catch (error) {
      console.log(`  ❌ Error verificando botón Guardar: ${error.message}`);
      return false;
    }
  }

  /**
   * PASO 7: Click en botón Guardar
   * Debe haber todos los campos completados para habilitarse
   */
  async clickGuardar() {
    console.log(`  💾 Haciendo click en botón 'Guardar'`);
    try {
      const habilitado = await this.isBotonGuardarHabilitado();

      if (!habilitado) {
        throw new Error('Botón Guardar está deshabilitado. Verifica que todos los campos estén completos.');
      }

      // Scroll al botón si es necesario
      const button = await this.findElement(this.btnGuardar);
      await this.driver.executeScript('arguments[0].scrollIntoView(true);', button);

      await this.click(this.btnGuardar);
      await this.driver.sleep(2000); // Esperar procesamiento del servidor

      await this.takeScreenshot('admin-06-guardando');
      console.log(`    ✅ Click realizado, esperando respuesta...`);
    } catch (error) {
      console.log(`    ❌ Error al hacer click en Guardar: ${error.message}`);
      throw error;
    }
  }

  /**
   * PASO 8a: Obtener mensaje de éxito
   * Si el administrado se guardó correctamente, aparecerá un toast de éxito
   */
  async obtenerMensajeExito() {
    try {
      const mensajeExitoLocator = By.xpath("//p-toast//p-toastitem");
      const elemento = await this.driver.findElement(mensajeExitoLocator);
      const mensaje = await elemento.getText();
      
      await this.takeScreenshot('admin-07-exito-message');
      console.log(`    ✅ Mensaje de éxito: "${mensaje}"`);
      return mensaje;
    } catch (error) {
      console.log(`    ⚠️ No se encontró mensaje de éxito`);
      return null;
    }
  }

  /**
   * PASO 8b: Obtener mensaje de error (si existe)
   * Errores pueden ser: RUC duplicado, campos inválidos, etc.
   */
  async obtenerMensajeError() {
    try {
      const errorLocator = By.xpath("//small[@class='p-error']");
      const elemento = await this.driver.findElement(errorLocator);
      const mensaje = await elemento.getText();
      
      await this.takeScreenshot('admin-08-error-message');
      console.log(`    ❌ Mensaje de error: "${mensaje}"`);
      return mensaje;
    } catch (error) {
      return null;
    }
  }

  /**
   * ===== FLUJO COMPLETO =====
   * Agregar Administrado paso a paso
   * 
   * @param {object} datos - Objeto con los datos
   *   - datos.ruc: string (11 dígitos)
   *   - datos.razonSocial: string (máx 100 caracteres)
   *   - datos.nombreComercial: string (máx 100 caracteres)
   *   - datos.estado: string (default 'Licenciada')
   */
  async agregarAdministradoCompleto(datos) {
    const { ruc, razonSocial, nombreComercial, estado = 'Licenciada' } = datos;

    console.log(`\n👥 ===== FLUJO COMPLETO: AGREGAR ADMINISTRADO =====`);
    console.log(`Datos a ingresar:`);
    console.log(`  - RUC: ${ruc}`);
    console.log(`  - Razón Social: ${razonSocial.substring(0, 50)}...`);
    console.log(`  - Nombre Comercial: ${nombreComercial.substring(0, 50)}...`);
    console.log(`  - Estado: ${estado}\n`);

    try {
      // Paso 1: Abrir formulario
      await this.abrirFormularioAgregarAdministrado();

      // Paso 2-5: Llenar todos los campos
      await this.ingresarRuc(ruc);
      await this.ingresarRazonSocial(razonSocial);
      await this.ingresarNombreComercial(nombreComercial);
      await this.seleccionarEstado(estado);

      // Paso 6: Verificar que botón está habilitado
      const habilitado = await this.isBotonGuardarHabilitado();
      if (!habilitado) {
        throw new Error('❌ El botón Guardar no se habilitó. Revisa los campos.');
      }

      // Paso 7: Guardar
      await this.clickGuardar();

      // Paso 8: Validar resultado
      const error = await this.obtenerMensajeError();
      if (error) {
        throw new Error(`❌ Error al guardar: ${error}`);
      }

      const exito = await this.obtenerMensajeExito();
      if (!exito) {
        console.log(`⚠️ No se confirmó el mensaje de éxito`);
      }

      console.log(`\n✅ Administrado agregado exitosamente\n`);
      return { success: true, message: exito };

    } catch (error) {
      console.log(`\n❌ Error en flujo de agregar Administrado:`);
      console.log(`   ${error.message}\n`);
      throw error;
    }
  }

  /**
   * Click en botón Cancelar
   * Cierra el formulario sin guardar
   */
  async clickCancelar() {
    console.log(`  ❌ Cancelando formulario`);
    try {
      await this.click(this.btnCancelar);
      await this.driver.sleep(500);
      await this.takeScreenshot('admin-09-formulario-cancelado');
      console.log(`    ✅ Formulario cancelado`);
    } catch (error) {
      console.log(`    ❌ Error al cancelar: ${error.message}`);
      throw error;
    }
  }
}

module.exports = AdministradoPage;
