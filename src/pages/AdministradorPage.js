const BasePage = require('./BasePage');
const { By } = require('selenium-webdriver');

/**
 * ADMINISTRADOR PAGE - Agregar nuevo administrador
 * Campos: RUC (11 dígitos), Razón Social (50 caracteres), 
 *         Nombre Comercial (igual a razón social), Estado (Licenciada)
 */
class AdministradorPage extends BasePage {
  // LOCALIZADORES - EXTRAÍDOS DEL HTML REAL ✅
  get buttonAgregarAdministrador() {
    return By.xpath("//button[contains(text(), 'Agregar Administrado')]");
  }

  get modalFormulario() {
    return By.xpath("//form");
  }

  get inputRuc() {
    return By.id('ruc'); // ✅ REAL
  }

  get inputRazonSocial() {
    return By.id('razon'); // ✅ REAL
  }

  get inputNombreComercial() {
    return By.id('comercial'); // ✅ REAL
  }

  get selectEstado() {
    return By.id('estado'); // ✅ REAL (PrimeNG dropdown)
  }

  get buttonGuardar() {
    return By.xpath("//button[contains(@label, 'Guardar')]");
  }

  get buttonCancelar() {
    return By.xpath("//button[contains(@label, 'Cancelar')]");
  }

  get mensajeExito() {
    return By.xpath("//p-toast//p-toastitem"); // PrimeNG toast
  }

  get mensajeErrorRuc() {
    return By.xpath("//small[contains(text(), 'RUC')]");
  }

  /**
   * Abrir formulario de agregar administrador
   */
  async abrirFormularioAgregarAdministrador() {
    console.log(`\n📋 ===== ABRIENDO FORMULARIO ADMINISTRADOR =====`);
    await this.click(this.buttonAgregarAdministrador);
    await this.waitForElement(this.modalFormulario);
    await this.takeScreenshot('01-formulario-abierto');
    console.log(`✅ Formulario abierto\n`);
  }

  /**
   * Llenar RUC
   */
  async ingresarRuc(ruc) {
    console.log(`📝 Ingresando RUC: ${ruc}`);
    await this.sendKeys(this.inputRuc, ruc);
    await this.takeScreenshot('02-ruc-ingresado');
  }

  /**
   * Llenar Razón Social
   */
  async ingresarRazonSocial(razonSocial) {
    console.log(`📝 Ingresando Razón Social: ${razonSocial}`);
    await this.sendKeys(this.inputRazonSocial, razonSocial);
    // Nombre comercial se llena automáticamente (si aplica)
    await this.takeScreenshot('03-razon-social-ingresada');
  }

  /**
   * Seleccionar Estado (Licenciada, etc.)
   * NOTA: Este es un dropdown de PrimeNG, no un select HTML normal
   */
  async seleccionarEstado(estado = 'Licenciada') {
    console.log(`🎯 Seleccionando Estado: ${estado}`);
    
    // Click para abrir dropdown
    const dropdown = await this.findElement(this.selectEstado);
    await dropdown.click();
    await this.driver.sleep(500);
    
    // Buscar y click en la opción
    const opciones = await this.driver.findElements(
      By.xpath(`//li[contains(text(), '${estado}')]`)
    );
    if (opciones.length > 0) {
      await opciones[0].click();
    } else {
      throw new Error(`Estado "${estado}" no encontrado en dropdown`);
    }
    
    await this.takeScreenshot('04-estado-seleccionado');
  }

  /**
   * Verificar que botón Guardar esté habilitado
   *
    // Scroll al botón si es necesario
    const button = await this.findElement(this.buttonGuardar);
    await this.driver.executeScript('arguments[0].scrollIntoView(true);', button);
    
    /
  async isBotonGuardarHabilitado() {
    const habilitado = await this.isEnabled(this.buttonGuardar);
    console.log(`🔘 Botón Guardar: ${habilitado ? 'HABILITADO ✅' : 'DESHABILITADO ❌'}`);
    return habilitado;
  }

  /**
   * Click en botón Guardar
   */
  async clickGuardar() {
    console.log(`💾 Haciendo click en Guardar`);
    const habilitado = await this.isBotonGuardarHabilitado();
    if (!habilitado) {
      throw new Error('Botón Guardar está deshabilitado. Verifica que todos los campos estén completos.');
    }
    await this.click(this.buttonGuardar);
    await this.driver.sleep(2000); // Esperar procesamiento
    await this.takeScreenshot('05-guardando');
  }

  /**
   * Verificar si apareció mensaje de éxito
   */
  async obtenerMensajeExito() {
    try {
      await this.waitForElement(this.mensajeExito);
      const mensaje = await this.getText(this.mensajeExito);
      console.log(`✅ Mensaje de éxito: ${mensaje}`);
      await this.takeScreenshot('06-exito-message');
      return mensaje;
    } catch (error) {
      console.log(`❌ No se encontró mensaje de éxito`);
      return null;
    }
  }

  /**
   * Verificar si apareció error de RUC duplicado
   */
  async obtenerMensajeErrorRuc() {
    try {
      const mensaje = await this.getText(this.mensajeErrorRuc);
      console.log(`⚠️ Error RUC: ${mensaje}`);
      await this.takeScreenshot('06-error-ruc');
      return mensaje;
    } catch (error) {
      return null;
    }
  }

  /**
   * Llenar formulario completo y guardar
   */
  async agregarAdministrador(ruc, razonSocial, estado = 'Licenciada') {
    console.log(`\n🔧 ===== AGREGANDO ADMINISTRADOR =====`);
    await this.abrirFormularioAgregarAdministrador();
    await this.ingresarRuc(ruc);
    await this.ingresarRazonSocial(razonSocial);
    await this.seleccionarEstado(estado);
    
    const habilitado = await this.isBotonGuardarHabilitado();
    if (!habilitado) {
      throw new Error('El botón Guardar no se habilitó. Revisa los campos.');
    }
    
    await this.clickGuardar();
    
    // Verificar si fue exitoso o error
    const mensajeError = await this.obtenerMensajeErrorRuc();
    if (mensajeError) {
      throw new Error(mensajeError);
    }
    
    const mensajeExito = await this.obtenerMensajeExito();
    if (!mensajeExito) {
      throw new Error('No se confirma si el administrador fue guardado');
    }
    
    console.log(`✅ Administrador agregado exitosamente\n`);
  }

  /**
   * Click cancelar
   */
  async clickCancelar() {
    console.log(`❌ Cancelando formulario`);
    await this.click(this.buttonCancelar);
    await this.takeScreenshot('07-formulario-cancelado');
  }
}

module.exports = AdministradorPage;
