'use strict';

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    // Nivel no tiene un campo de tipo string, así que el admin muestra el id
    // en la relación Capturista -> Nivel. Usamos la descripción como título.
    const contentTypes = strapi.plugin('content-manager').service('content-types');
    const uid = 'api::capturista.capturista';
    const config = await contentTypes.findConfiguration({ uid });
    const nivelEdit = config.metadatas?.nivel?.edit;

    if (nivelEdit && (!nivelEdit.mainField || nivelEdit.mainField === 'id')) {
      nivelEdit.mainField = 'descripcion';
      await contentTypes.updateConfiguration({ uid }, config);
    }
  },
};
