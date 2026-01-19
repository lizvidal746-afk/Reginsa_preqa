const { expect } = require('chai');

/**
 * ASSERTIONS - Validaciones personalizadas
 */
class Assertions {
  /**
   * Verificar que elemento es verdadero
   */
  static assertTrue(valor, mensaje = 'El valor debería ser verdadero') {
    expect(valor, mensaje).to.be.true;
  }

  /**
   * Verificar que elemento es falso
   */
  static assertFalse(valor, mensaje = 'El valor debería ser falso') {
    expect(valor, mensaje).to.be.false;
  }

  /**
   * Verificar igualdad
   */
  static assertEqual(actual, esperado, mensaje = '') {
    expect(actual, `Esperado: ${esperado}, Actual: ${actual}. ${mensaje}`).to.equal(esperado);
  }

  /**
   * Verificar que está contenido
   */
  static assertContains(texto, contenido, mensaje = '') {
    expect(texto, `"${contenido}" no encontrado en "${texto}". ${mensaje}`).to.include(contenido);
  }

  /**
   * Verificar que no contiene
   */
  static assertNotContains(texto, contenido, mensaje = '') {
    expect(texto, `"${contenido}" no debería estar en "${texto}". ${mensaje}`).to.not.include(contenido);
  }

  /**
   * Verificar que es nulo
   */
  static assertNull(valor, mensaje = 'El valor debería ser nulo') {
    expect(valor, mensaje).to.be.null;
  }

  /**
   * Verificar que no es nulo
   */
  static assertNotNull(valor, mensaje = 'El valor no debería ser nulo') {
    expect(valor, mensaje).to.not.be.null;
  }

  /**
   * Verificar que array contiene elemento
   */
  static assertArrayContains(array, elemento, mensaje = '') {
    expect(array, `${elemento} no encontrado en array. ${mensaje}`).to.include(elemento);
  }

  /**
   * Verificar que array tiene X elementos
   */
  static assertArrayLength(array, longitud, mensaje = '') {
    expect(array, `Array debería tener ${longitud} elementos. ${mensaje}`).to.have.lengthOf(longitud);
  }

  /**
   * Verificar que objeto tiene propiedad
   */
  static assertHasProperty(objeto, propiedad, mensaje = '') {
    expect(objeto, `${propiedad} no encontrada en objeto. ${mensaje}`).to.have.property(propiedad);
  }
}

module.exports = Assertions;
