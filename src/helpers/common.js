/**
 * HELPERS COMUNES - Funciones de utilidad
 */
class CommonHelpers {
  /**
   * Esperar X milisegundos
   */
  static async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Generar timestamp
   */
  static obtenerTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Formatear fecha
   */
  static formatearFecha(fecha = new Date()) {
    return fecha.toLocaleDateString('es-PE', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  /**
   * Logger simple
   */
  static log(tipo, mensaje) {
    const timestamp = new Date().toLocaleTimeString();
    const emojis = {
      INFO: 'ℹ️',
      SUCCESS: '✅',
      ERROR: '❌',
      WARNING: '⚠️',
      DEBUG: '🐛'
    };
    
    console.log(`[${timestamp}] ${emojis[tipo] || ''} ${mensaje}`);
  }

  /**
   * Validar RUC (11 dígitos)
   */
  static validarRuc(ruc) {
    return /^\d{11}$/.test(ruc);
  }

  /**
   * Validar Razón Social (máximo 50 caracteres)
   */
  static validarRazonSocial(razonSocial) {
    return razonSocial && razonSocial.length > 0 && razonSocial.length <= 50;
  }

  /**
   * Verificar si objeto contiene propiedades requeridas
   */
  static verificarPropiedades(objeto, propiedades) {
    return propiedades.every(prop => prop in objeto);
  }
}

module.exports = CommonHelpers;
