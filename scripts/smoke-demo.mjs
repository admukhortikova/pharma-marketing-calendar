import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://127.0.0.1:3100';

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const response = await fetch(base, { signal: AbortSignal.timeout(3000) });
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  throw new Error('Next.js server did not become ready');
}

async function post(action, additional) {
  const response = await fetch(base + '/api/ai', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action, ...additional }),
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, 200, action + ' HTTP status');
  return response.json();
}

await waitForServer();
const campaign = {
  name: 'Тестовая кампания', season: 'ОРВИ',
  start_date: '2027-02-20', end_date: '2027-04-20',
  regions: ['Москва'], channels: ['Диджитал'],
  budget: 1000, spent: 0, objectives: 'Синтетический тест', metrics: [],
};
const risks = await post('analyze_risks', { campaign });
assert.equal(risks.mode, 'demo');
assert.ok(Array.isArray(risks.result.risks));

const recommendations = await post('recommend', { campaign });
assert.equal(recommendations.mode, 'demo');
assert.ok(Array.isArray(recommendations.result.recommendations));

const conflicts = await post('detect_conflicts', { campaigns: [campaign] });
assert.equal(conflicts.mode, 'demo');
assert.ok(Array.isArray(conflicts.result.conflicts));

const checklist = await post('generate_checklist', { campaign });
assert.equal(checklist.mode, 'demo');
assert.equal(checklist.result.checklist[0].due_date, '2027-02-06');
console.log('HTTP demo smoke test passed: risks, recommendations, conflicts, checklist.');
