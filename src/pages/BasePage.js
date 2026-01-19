const { By, until, Key } = require('selenium-webdriver');
const fs = require('fs');
const path = require('path');
const config = require('../../config/environments');

/**
 * CLASE BASE - Todos los Page Objects heredan de esta
 * Contiene métodos reutilizables para interactuar con elementos
 */
class BasePage {
  constructor(driver) {
    this.driver = driver;
    this.waitTime = config.timeouts.explicit;
  }

  /**
   * Esperar a que elemento sea visible y retornar
   */
  async findElement(locator) {
    await this.driver.wait(until.elementLocated(locator), this.waitTime);
    return this.driver.findElement(locator);
  }

  /**
   * Esperar a que elemento sea visible (sin retornar)
   */
  async waitForElement(locator) {
    await this.driver.wait(until.elementLocated(locator), this.waitTime);
  }

  /**
   * Click en elemento
   */
  async click(locator) {
    const element = await this.findElement(locator);
    await this.driver.wait(until.elementIsEnabled(element), this.waitTime);
    await element.click();
  }

  /**
   * Escribir texto en input
   */
  async sendKeys(locator, text) {
    const element = await this.findElement(locator);
    await element.clear();
    await element.sendKeys(text);
  }

  /**
   * Obtener texto de elemento
   */
  async getText(locator) {
    const element = await this.findElement(locator);
    return element.getText();
  }

  /**
   * Obtener valor de atributo
   */
  async getAttribute(locator, attribute) {
    const element = await this.findElement(locator);
    return element.getAttribute(attribute);
  }

  /**
   * Verificar si elemento está presente
   */
  async isDisplayed(locator) {
    try {
      const element = await this.findElement(locator);
      return element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Verificar si elemento está habilitado (clickeable)
   */
  async isEnabled(locator) {
    try {
      const element = await this.findElement(locator);
      return element.isEnabled();
    } catch (error) {
      return false;
    }
  }

  /**
   * Seleccionar opción de dropdown
   */
  async selectByText(locator, text) {
    const element = await this.findElement(locator);
    const options = await element.findElements(By.tagName('option'));
    
    for (const option of options) {
      const optionText = await option.getText();
      if (optionText === text) {
        await option.click();
        return;
      }
    }
    throw new Error(`Opción "${text}" no encontrada en dropdown`);
  }

  /**
   * Hacer screenshot
   */
  async takeScreenshot(fileName) {
    if (!config.screenshots) return;
    
    const screenshotDir = path.join(__dirname, '../../reports/screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const screenshot = await this.driver.takeScreenshot();
    const filePath = path.join(screenshotDir, `${fileName}-${Date.now()}.png`);
    fs.writeFileSync(filePath, screenshot, 'base64');
    console.log(`📸 Screenshot guardado: ${filePath}`);
  }

  /**
   * Navegar a URL
   */
  async navigate(url) {
    await this.driver.get(url);
  }

  /**
   * Esperar que página cargue completamente
   */
  async waitForPageLoad() {
    await this.driver.wait(
      async () => {
        const state = await this.driver.executeScript('return document.readyState');
        return state === 'complete';
      },
      config.timeouts.pageLoad
    );
  }

  /**
   * Ejecutar JavaScript
   */
  async executeScript(script, ...args) {
    return this.driver.executeScript(script, ...args);
  }

  /**
   * Limpiar cookies y storage
   */
  async clearBrowserData() {
    await this.driver.executeScript('window.sessionStorage.clear();');
    await this.driver.executeScript('window.localStorage.clear();');
    await this.driver.manage().deleteAllCookies();
  }

  /**
   * Cerrar pestaña actual
   */
  async closeCurrentWindow() {
    await this.driver.close();
    const handles = await this.driver.getAllWindowHandles();
    if (handles.length > 0) {
      await this.driver.switchTo().window(handles[0]);
    }
  }

  /**
   * Cambiar a ventana/tab siguiente
   */
  async switchToNextWindow() {
    const handles = await this.driver.getAllWindowHandles();
    if (handles.length > 1) {
      await this.driver.switchTo().window(handles[handles.length - 1]);
    }
  }

  /**
   * Obtener URL actual
   */
  async getCurrentUrl() {
    return this.driver.getCurrentUrl();
  }

  /**
   * Obtener título de página
   */
  async getPageTitle() {
    return this.driver.getTitle();
  }

  /**
   * Limpiar sesión - borrar cookies y sessionStorage
   */
  async clearSession() {
    try {
      // Borrar todas las cookies
      await this.driver.manage().deleteAllCookies();
      
      // Limpiar localStorage y sessionStorage
      await this.driver.executeScript(`
        localStorage.clear();
        sessionStorage.clear();
      `);
      
      console.log('✅ Sesión limpiada (cookies y storage)');
    } catch (error) {
      console.log('⚠️ No se pudo limpiar sesión:', error.message);
    }
  }
}

module.exports = BasePage;
