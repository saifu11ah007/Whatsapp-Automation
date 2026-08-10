const dns = require('dns').promises;

(async () => {
  const srv = '_mongodb._tcp.cluster0.ypksy5f.mongodb.net';
  try {
    const records = await dns.resolveSrv(srv);
    console.log('SRV records:', records);
  } catch (err) {
    console.error('SRV lookup error:', err);
    process.exitCode = 1;
  }
})();
