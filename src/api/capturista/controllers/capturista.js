'use strict';

/**
 *  capturista controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::capturista.capturista', ({ strapi }) => ({
  async create(ctx) {
    const data = ctx.request.body?.data;
    const usuarioId = data?.usuario?.connect?.[0]?.documentId;
    const personaId = data?.persona?.connect?.[0]?.documentId;

    if (typeof usuarioId !== 'string' || typeof personaId !== 'string') {
      return ctx.badRequest('Se requieren usuario y persona para crear el capturista.');
    }

    const [usuario, persona] = await Promise.all([
      strapi.db.query('plugin::users-permissions.user').findOne({ where: { documentId: usuarioId } }),
      strapi.db.query('api::persona.persona').findOne({ where: { documentId: personaId } }),
    ]);

    if (!usuario || !persona) {
      return ctx.badRequest('El usuario o la persona ya no existen.');
    }

    const capturista = await strapi.db.query('api::capturista.capturista').create({
      data: { usuario: usuario.id, persona: persona.id },
    });

    ctx.status = 201;
    return this.transformResponse(await this.sanitizeOutput(capturista, ctx));
  },
}));
