/**
 * Configuración de Allure para Mocha
 * Genera reportes web con screenshots y estadísticas
 */

const AllureReporter = require('allure-mocha/runtime');

// Hook para captura automática en caso de fallo
exports.setupAllure = (driver) => {
  // Se ejecuta en afterEach
};

exports.addScreenshot = async (driver, name) => {
  try {
    const screenshot = await driver.takeScreenshot();
    AllureReporter.addAttachment(name, Buffer.from(screenshot, 'base64'), 'image/png');
  } catch (error) {
    console.log('No se pudo capturar screenshot:', error.message);
  }
};

exports.addStep = (name) => {
  AllureReporter.addStep(name);
};
