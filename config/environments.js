/**
 * Configuración de entornos y variables globales
 * Carga variables del archivo .env
 */

require('dotenv').config();

module.exports = {
  // Base URL de la aplicación
  baseUrl: process.env.BASE_URL || 'https://reginsaqa.sunedu.gob.pe',

  // Navegador
  browser: process.env.BROWSER || 'chrome',
  headless: process.env.HEADLESS === 'true' || false,  // false = MOSTRAR NAVEGADOR

  // Credenciales de prueba
  credentials: {
    username: process.env.TEST_USERNAME || 'lizvidal',
    password: process.env.TEST_PASSWORD || 'QA1234510qa',
  },

  // Configuración de Selenium Grid
  grid: {
    url: process.env.GRID_URL || 'http://localhost:4444',
    hub: process.env.GRID_HUB || 'http://localhost:4444',
  },

  // Para compatibilidad con tests
  seleniumGridUrl: process.env.GRID_URL || 'http://localhost:4444',

  // Timeouts (en milisegundos)
  timeouts: {
    implicit: parseInt(process.env.IMPLICIT_TIMEOUT) || 10000,
    explicit: parseInt(process.env.EXPLICIT_TIMEOUT) || 15000,
    page: parseInt(process.env.PAGE_TIMEOUT) || 30000,
    short: 5000,
    medium: 10000,
    long: 20000,
  },

  // Estados del dropdown
  estados: {
    licenciada: 'Licenciada',
    suspendida: 'Suspendida',
    cancelada: 'Cancelada',
  },

  // Mensajes esperados
  messages: {
    success: 'Se registró correctamente',
    duplicateRuc: 'El RUC ya existe',
    invalidRuc: 'RUC inválido',
    requiredField: 'Campo requerido',
  },
};
