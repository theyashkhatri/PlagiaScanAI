const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');
test('local API validation and health', async () => {
  const server = app.listen(0, '127.0.0.1');
  try {
    await new Promise(resolve => server.once('listening', resolve));
    const base = 'http://127.0.0.1:' + server.address().port;
    const health = await fetch(base + '/health');
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), {status:'ok'});
    for (const body of [{text:42},{text:'short'},{text:'x'.repeat(20001)},{text:'x'.repeat(60), sensitivity:'invalid'}]) {
      const res = await fetch(base + '/api/analyze', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      assert.equal(res.status,400);
      await res.json();
    }
    assert.equal((await fetch(base + '/server.js')).status,404);
    assert.equal((await fetch(base + '/package.json')).status,404);
    assert.equal((await fetch(base + '/api/logs')).status,400);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
