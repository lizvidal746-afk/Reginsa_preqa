const { faker } = require('@faker-js/faker');

/**
 * GENERADOR DE DATOS - Crear datos ficticios para tests
 */
class DataGenerator {
  /**
   * Generar RUC válido (11 dígitos)
   * Importante: Es ficticio, solo para tests
   */
  static generarRuc() {
    // RUC: 11 dígitos. Formato: 10 dígitos + dígito verificador
    const ruc = Math.floor(Math.random() * 10000000000) + 10000000000;
    return ruc.toString();
  }

  /**
   * Generar RUCs múltiples y únicos
   */
  static generarRucsUnicos(cantidad = 5) {
    const rucs = new Set();
    while (rucs.size < cantidad) {
      rucs.add(this.generarRuc());
    }
    return Array.from(rucs);
  }

  /**
   * Generar Razón Social ficticia (máximo 100 caracteres según HTML)
   * HTML: maxlength="100"
   */
  static generarRazonSocial() {
    const palabras = [
      'EMPRESA', 'COMERCIAL', 'INDUSTRIAL', 'SERVICIOS',
      'TECNOLOGÍA', 'CONSULTORÍA', 'INVERSIONES', 'EXPORTACIONES'
    ];
    const tipo = palabras[Math.floor(Math.random() * palabras.length)];
    const numero = Math.floor(Math.random() * 9999);
    const razonSocial = `${tipo} ${numero} S.A.C.`;
    
    // Asegurar que no exceda 100 caracteres
    return razonSocial.substring(0, 100);
  }

  /**
   * Generar múltiples registros con datos únicos
   */
  static generarRegistros(cantidad = 5) {
    const registros = [];
    const rucsGenerados = new Set();

    for (let i = 0; i < cantidad; i++) {
      let ruc;
      // Asegurar RUC único
      do {
        ruc = this.generarRuc();
      } while (rucsGenerados.has(ruc));
      
      rucsGenerados.add(ruc);

      registros.push({
        ruc: ruc,
        razonSocial: this.generarRazonSocial(),
        nombreComercial: this.generarRazonSocial(), // Igual a razón social
        estado: 'Licenciada' // Por ahora solo este estado
      });
    }

    return registros;
  }

  /**
   * Obtener credenciales de prueba
   */
  static obtenerCredenciales() {
    return {
      usuario: process.env.LOGIN_USER || 'lizvidal',
      password: process.env.LOGIN_PASSWORD || 'QA1234510qa'
    };
  }
}

module.exports = DataGenerator;
