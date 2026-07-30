const config = require('../app/config.json');

// Clear proxy environment variables to prevent wrangler errors
delete process.env.HTTP_PROXY;
delete process.env.HTTPS_PROXY;
delete process.env.http_proxy;
delete process.env.https_proxy;

// Pop a lil' monogram in the terminal
console.info(config.ascii);
