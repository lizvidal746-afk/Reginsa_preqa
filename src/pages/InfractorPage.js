const BasePage = require('./BasePage');
const { By } = require('selenium-webdriver');

/**
 * INFRACTOR Y SANCIÓN PAGE
 * 
 * FLUJO:
 * 1. Click en menú "Infractor y Sanción"
 * 2. Validar que se cargó la página
 * 3. Luego realizar acciones como agregar administrado
 * 
 * NOTA: Esta página es el punto de entrada al módulo
 * Desde aquí se pueden ejecutar múltiples flujos
 */
class InfractorPage extends BasePage {
  
  // ========== LOCALIZADORES ==========

  /**
   * Menú "Infractor y Sanción"
   * Ubicado en menú lateral de navegación
   */
  get menuInfractorySancion() {
    // Intenta diferentes variantes de XPath
    return By.xpath(`
      //a[contains(text(), 'Infractor') and contains(text(), 'Sanción')] |
      //span[contains(text(), 'Infractor') and contains(text(), 'Sanción')]/.. |
      //*[contains(text(), 'Infractor y Sanción')] |
      //a[contains(@routerlink, 'infractor')]
    `);
  }

  /**
   * Elemento que confirma que se cargó la página
   * (ajustar según HTML real)
   */
  get lblInfractorySancion() {
    return By.xpath("//h2[contains(text(), 'Infractor')] | //span[contains(text(), 'Infractor')]");
  }

  /**
   * Contenedor principal de la página
   */
  get mainContent() {
    return By.xpath("//div[@class='container'] | //main");
  }

  // ========== MÉTODOS ==========

  /**
   * PASO 1: Click en menú "Infractor y Sanción"
   * Navega al módulo de Infractor y Sanción
   */
  async clickMenuInfractorySancion() {
    console.log(`\n🔗 Click en menú 'Infractor y Sanción'`);
    try {
      await this.click(this.menuInfractorySancion);
      await this.driver.sleep(2000); // Esperar a que cargue la página
      await this.takeScreenshot('01-click-menu-infractor-sancion');
      console.log(`  ✅ Menú clickeado, página cargando...\n`);
    } catch (error) {
      console.log(`  ❌ Error al hacer click en menú: ${error.message}`);
      throw error;
    }
  }

  /**
   * PASO 2: Validar que la página de Infractor y Sanción cargó correctamente
   * Verifica que aparezcan elementos característicos de la página
   */
  async validarPaginaCargada() {
    console.log(`✓ Validando que la página 'Infractor y Sanción' cargó...`);
    try {
      // Esperar a que el menú esté visible
      await this.waitForElement(this.lblInfractorySancion);
      
      const titulo = await this.getText(this.lblInfractorySancion);
      console.log(`  ✅ Página cargada: "${titulo}"\n`);
      
      await this.takeScreenshot('02-pagina-infractor-sancion-cargada');
      return true;
    } catch (error) {
      console.log(`  ❌ Error: Página no cargó correctamente`);
      throw error;
    }
  }

  /**
   * ===== FLUJO REUTILIZABLE =====
   * 
   * Este flujo se ejecuta UNA SOLA VEZ al inicio
   * y luego todos los tests usan esta página
   */
  async goToInfractorySancionPage() {
    console.log(`\n📄 ===== NAVEGANDO A: INFRACTOR Y SANCIÓN =====`);
    
    await this.clickMenuInfractorySancion();
    await this.validarPaginaCargada();
    
    console.log(`✅ Página 'Infractor y Sanción' lista para usar\n`);
  }

  /**
   * Obtener URL actual
   * Útil para verificar en qué página estamos
   */
  async getCurrentUrlInfo() {
    const url = await this.getCurrentUrl();
    console.log(`🔗 URL actual: ${url}`);
    return url;
  }

  /**
   * Obtener título de la página
   */
  async getPageTitleInfo() {
    const titulo = await this.getPageTitle();
    console.log(`📄 Título: ${titulo}`);
    return titulo;
  }

  /**
   * Refrescar página
   * Útil si hay cambios en datos y necesitas recargar
   */
  async refrescarPagina() {
    console.log(`🔄 Refrescando página...`);
    await this.driver.navigate().refresh();
    await this.driver.sleep(2000);
    await this.takeScreenshot('refresh-pagina');
    console.log(`  ✅ Página refrescada\n`);
  }

  /**
   * Ir atrás en navegador
   */
  async irAtras() {
    console.log(`⬅️ Yendo atrás...`);
    await this.driver.navigate().back();
    await this.driver.sleep(1500);
    await this.takeScreenshot('ir-atras');
    console.log(`  ✅ Atrás realizado\n`);
  }
}

module.exports = InfractorPage;
