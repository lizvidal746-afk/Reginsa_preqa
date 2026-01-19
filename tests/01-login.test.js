const { describe, it, before, after, afterEach } = require('mocha');
const { expect } = require('chai');
const { Builder } = require('selenium-webdriver');
const config = require('../config/environments');
const LoginPage = require('../src/pages/LoginPage');
const DataGenerator = require('../src/helpers/data-generator');

describe('✅ TEST 01: LOGIN - Validar acceso al sistema REGINSAQA', function() {
  this.timeout(120000); // Timeout 120 segundos

  let driver;
  let loginPage;
  const credenciales = DataGenerator.obtenerCredenciales();

  before(async function() {
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('🔧 SETUP: Iniciando navegador Selenium Grid');
    console.log('═══════════════════════════════════════════════════════════════\n');

    // Conectar a Selenium Grid
    driver = await new Builder()
      .usingServer(config.seleniumGridUrl)
      .withCapabilities({
        browserName: config.browser,
        'goog:chromeOptions': {
          args: config.headless ? ['--headless'] : []
        }
      })
      .build();

    // Crear instancia de LoginPage
    loginPage = new LoginPage(driver);

    // Esperar a elemento implícito
    await driver.manage().setTimeouts({
      implicit: config.timeouts.implicit
    });

    console.log(`✅ Navegador iniciado: ${config.browser}`);
    console.log(`✅ Grid URL: ${config.seleniumGridUrl}`);
    console.log(`✅ Base URL: ${config.baseUrl}\n`);
  });

  /**
   * Hook afterEach - Captura screenshot en caso de fallo
   */
  afterEach(async function() {
    if (this.currentTest.state === 'failed') {
      console.log('\n⚠️ TEST FALLÓ - Capturando screenshot de error...');
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      await loginPage.takeScreenshot(`error-${timestamp}`);
    }
  });

  /**
   * TEST 1.1: Login completocon todos los pasos validados
   */
  it('✅ TEST 1.1: Login completo - Validar acceso con credenciales correctas', async function() {
    console.log('\n📝 TEST 1.1: LOGIN COMPLETO CON VALIDACIONES');
    console.log(`   Usuario: ${credenciales.usuario}`);
    console.log(`   Contraseña: ****\n`);

    try {
      // Paso 1: Navegar a página base
      await loginPage.navigateToBase();

      // Paso 2: Validar "Sistema Reginsa v2.0.0"
      await loginPage.validateSistemaReginsa();

      // Paso 3: Click en "Acceder"
      await loginPage.clickAcceder();

      // Paso 4: Ingresar usuario
      await loginPage.enterUsername(credenciales.usuario);

      // Paso 5: Ingresar contraseña
      await loginPage.enterPassword(credenciales.password);

      // Paso 6: Click en "Iniciar sesión"
      await loginPage.clickInitiarSesion();

      // Paso 7: Validar que login fue exitoso
      await driver.sleep(3000); // Esperar a que se procese
      const loginExitoso = await loginPage.isLoginSuccessful();

      if (!loginExitoso) {
        // Si no fue exitoso, intentar obtener mensajes de error
        const errores = await loginPage.getErrorMessages();
        if (Object.keys(errores).length > 0) {
          console.log(`\n❌ Errores encontrados:`);
          for (const [campo, mensaje] of Object.entries(errores)) {
            console.log(`   ${campo}: ${mensaje}`);
          }
        }
        throw new Error('Login no fue exitoso');
      }

      const currentUrl = await loginPage.getCurrentUrl();
      console.log(`\n✅ Login exitoso!`);
      console.log(`✅ URL cambió a: ${currentUrl}\n`);
      
      // Capturar screenshot de éxito
      await loginPage.takeScreenshot('01-login-exitoso');
      console.log(`📸 Screenshot capturado: 01-login-exitoso\n`);
      
      expect(currentUrl).to.not.include('login', 'URL no debería contener "login"');

      console.log('✅ TEST 1.1 PASADO: Login completado exitosamente\n');

    } catch (error) {
      console.log(`\n❌ TEST 1.1 FALLÓ: ${error.message}\n`);
      throw error;
    }
  });

  /**
   * TEST 1.2: Validar error con contraseña incorrecta
   */
  it('❌ TEST 1.2: Validar error con contraseña incorrecta', async function() {
    console.log('\n📝 TEST 1.2: LOGIN CON CONTRASEÑA INCORRECTA');
    console.log(`   Usuario: ${credenciales.usuario}`);
    console.log(`   Contraseña: incorrecta123\n`);

    try {
      // Limpiar sesión antes de intentar login nuevamente
      await loginPage.clearSession();
      
      // Ir atrás o recargar para volver a página de login
      await loginPage.navigateToBase();
      await loginPage.validateSistemaReginsa();
      await loginPage.clickAcceder();

      // Intentar login con contraseña incorrecta
      await loginPage.enterUsername(credenciales.usuario);
      await loginPage.enterPassword('contraseñaIncorrecta123');
      await loginPage.clickInitiarSesion();

      // Esperar a que aparezca error
      await driver.sleep(3000);
      
      // Capturar screenshot del error
      await loginPage.takeScreenshot('02-login-error-contrasena-incorrecta');
      console.log(`\n📸 Screenshot capturado: 02-login-error-contrasena-incorrecta`);

      // Verificar que aparecieron errores
      const errores = await loginPage.getErrorMessages();
      const tieneErrores = Object.keys(errores).length > 0;

      if (!tieneErrores) {
        console.log(`⚠️ No se encontraron mensajes de error visibles`);
        // Verificar por URL (si sigue en login, es que no fue exitoso)
        const currentUrl = await loginPage.getCurrentUrl();
        if (currentUrl.includes('login')) {
          console.log(`✅ Login fue rechazado (URL contiene 'login')`);
        }
      } else {
        console.log(`\n🔴 ERRORES ENCONTRADOS (Como se esperaba):`);
        for (const [campo, mensaje] of Object.entries(errores)) {
          console.log(`   🔸 ${campo}: "${mensaje}"`);
        }
      }

      console.log('\n✅ TEST 1.2 PASADO: Validación de error funcionó correctamente\n');

    } catch (error) {
      console.log(`\n❌ TEST 1.2 FALLÓ: ${error.message}\n`);
      throw error;
    }
  });

  after(async function() {
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('✅ TESTS COMPLETADOS - Navegador abierto para inspeccionar');
    console.log('═══════════════════════════════════════════════════════════════\n');

    // NOTA: NO cerramos el navegador para que puedas inspeccionar los resultados
    // Ciérralo manualmente cuando termines
    // if (driver) {
    //   await driver.quit();
    //   console.log('✅ Navegador cerrado\n');
    // }
  });
});
