const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api/grok',
    createProxyMiddleware({
      target: 'https://api.x.ai',
      changeOrigin: true,
      pathRewrite: {
        '^/api/grok': '/v1/chat/completions',
      },
    })
  );
};
