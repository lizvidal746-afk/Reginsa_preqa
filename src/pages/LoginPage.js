const BasePage = require('./BasePage');
const { By } = require('selenium-webdriver');

/**
 * LOGIN PAGE - Página de Login de REGINSAQA
 * 
 * FLUJO:
 * 1. Navegar a URL base
 * 2. Validar "Sistema Reginsa v2.0.0"
 * 3. Click en botón "Acceder"
 * 4. Ingresar usuario
 * 5. Ingresar contraseña
 * 6. Click en "Iniciar sesión"
 * 7. Validar login exitoso
 */
class LoginPage extends BasePage {
  // ========== LOCALIZADORES PÁGINA INICIAL ==========
  get lblSistemaReginsa() {
    return By.xpath("//*[contains(text(), 'Sistema Reginsa v2.0.0')]");
  }

  get btnAcceder() {
    return By.xpath("//button[@label='Acceder Ahora']");
  }

  // ========== LOCALIZADORES FORMULARIO LOGIN ==========
  // Extraídos del HTML: <input type="text" class="form-control" id="txtUsername" ...>
  get txtUsername() {
    return By.id('txtUsername'); // ✅ ID REAL DEL HTML
  }

  // Extraído del HTML: <input type="password" class="form-control" id="txtPassword" ...>
  get txtPassword() {
    return By.id('txtPassword'); // ✅ ID REAL DEL HTML
  }

  // Extraído del HTML: <input type="button" class="btn btn btn-primary" id="btnLoginPunku" value="Iniciar sesión">
  get btnLoginPunku() {
    return By.id('btnLoginPunku'); // ✅ ID REAL DEL HTML
  }

  get spanUsernameError() {
    return By.id('spanUsername');
  }

  get spanPasswordError() {
    return By.id('spanPassword');
  }

  // ========== MÉTODOS ==========

  /**
   * PASO 1: Navegar a página base
   */
  async navigateToBase() {
    console.log(`\n📍 PASO 1: Navegando a https://reginsaqa.sunedu.gob.pe`);
    await this.navigate('https://reginsaqa.sunedu.gob.pe');
    await this.takeScreenshot('01-pagina-inicial');
  }

  /**
   * PASO 2: Validar que está en página correcta
   * Debe mostrar "Sistema Reginsa v2.0.0"
   */
  async validateSistemaReginsa() {
    console.log(`✓ PASO 2: Validando 'Sistema Reginsa v2.0.0'`);
    try {
      await this.waitForElement(this.lblSistemaReginsa);
      const texto = await this.getText(this.lblSistemaReginsa);
      console.log(`  ✅ Encontrado: "${texto}"`);
      await this.takeScreenshot('02-sistema-reginsa-validado');
      return true;
    } catch (error) {
      console.log(`  ❌ No se encontró "Sistema Reginsa v2.0.0"`);
      throw error;
    }
  }

  /**
   * PASO 3: Hacer click en botón "Acceder"
   */
  async clickAcceder() {
    console.log(`🔘 PASO 3: Click en botón 'Acceder'`);
    await this.click(this.btnAcceder);
    await this.driver.sleep(2000); // Esperar redirección
    await this.takeScreenshot('03-click-acceder');
  }

  /**
   * PASO 4: Ingresar usuario
   * @param {string} username - Usuario (ej: 'lizvidal')
   */
  async enterUsername(username) {
    console.log(`📝 PASO 4: Ingresando usuario: "${username}"`);
    await this.sendKeys(this.txtUsername, username);
    await this.takeScreenshot('04-usuario-ingresado');
  }

  /**
   * PASO 5: Ingresar contraseña
   * @param {string} password - Contraseña
   */
  async enterPassword(password) {
    console.log(`🔐 PASO 5: Ingresando contraseña`);
    await this.sendKeys(this.txtPassword, password);
    await this.takeScreenshot('05-password-ingresado');
  }

  /**
   * PASO 6: Click en "Iniciar sesión"
   */
  async clickInitiarSesion() {
    console.log(`🔘 PASO 6: Click en 'Iniciar sesión'`);
    await this.click(this.btnLoginPunku);
    await this.driver.sleep(3000); // Esperar a procesar login
    await this.takeScreenshot('06-click-iniciar-sesion');
  }

  /**
   * FLUJO COMPLETO: Login paso a paso
   * 
   * @param {string} username - Usuario
   * @param {string} password - Contraseña
   */
  async performCompleteLogin(username, password) {
    console.log(`\n🔐 ===== FLUJO COMPLETO: LOGIN =====`);
    
    await this.navigateToBase();
    await this.validateSistemaReginsa();
    await this.clickAcceder();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickInitiarSesion();
    await this.waitForPageLoad();
    
    console.log(`✅ Login completado exitosamente\n`);
  }

  /**
   * PASO 7: Validar si login fue exitoso
   * Verificar que URL cambió o que aparecen elementos del panel
   */
  async isLoginSuccessful() {
    try {
      const currentUrl = await this.getCurrentUrl();
      console.log(`🔗 URL actual: ${currentUrl}`);
      
      // Si URL contiene "login", probablemente falló
      if (currentUrl.includes('login')) {
        return false;
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * PASO 8: Obtener mensaje de error (si existe)
   */
  async getErrorMessages() {
    const errors = {};
    
    try {
      const usernameError = await this.getText(this.spanUsernameError);
      if (usernameError) errors.username = usernameError;
    } catch (e) {}
    
    try {
      const passwordError = await this.getText(this.spanPasswordError);
      if (passwordError) errors.password = passwordError;
    } catch (e) {}
    
    return errors;
  }
}

module.exports = LoginPage;
