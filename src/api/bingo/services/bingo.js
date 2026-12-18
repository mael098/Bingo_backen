'use strict';

/**
 * bingo service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::bingo.bingo');
