const { mergeConfig } = require('vite');

module.exports = (config) => {
  // Important: always return the modified config
  return mergeConfig(config, {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
   server: {
      host: true,
      port: 5173,
      allowedHosts: ['bkend-tampico.icu'],
    },
  });
};
