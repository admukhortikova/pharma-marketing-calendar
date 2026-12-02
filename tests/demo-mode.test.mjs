import assert from 'node:assert/strict';
import test from 'node:test';
import { canUsePaidAI } from '../lib/paid-ai-access.ts';
import { demoResponse } from '../lib/demo-ai.ts';

test('paid provider calls require explicit enablement and a privileged token', () => {
  process.env.OPENROUTER_API_KEY = 'provider-test-key';
  process.env.AI_ADMIN_TOKEN = 'b'.repeat(40);
  delete process.env.ENABLE_PAID_AI;
  assert.equal(canUsePaidAI(new Request('http://localhost/api/ai')), false);
  process.env.ENABLE_PAID_AI = 'true';
  assert.equal(canUsePaidAI(new Request('http://localhost/api/ai')), false);
  assert.equal(canUsePaidAI(new Request('http://localhost/api/ai', {
    headers: { authorization: 'Bearer invalid' }
  })), false);
  assert.equal(canUsePaidAI(new Request('http://localhost/api/ai', {
    headers: { authorization: 'Bearer ' + process.env.AI_ADMIN_TOKEN }
  })), true);
  delete process.env.OPENROUTER_API_KEY;
  delete process.env.AI_ADMIN_TOKEN;
  delete process.env.ENABLE_PAID_AI;
});

test('demo replies preserve the marketing screens JSON contracts', () => {
  const risks = demoResponse('analyze_risks');
  assert.equal(risks.mode, 'demo');
  assert.ok(Array.isArray(risks.result.risks));
  const advice = demoResponse('recommend');
  assert.ok(Array.isArray(advice.result.recommendations));
  assert.equal(typeof advice.result.brief_template, 'string');
  const conflicts = demoResponse('detect_conflicts');
  assert.ok(Array.isArray(conflicts.result.conflicts));
  const checklist = demoResponse('generate_checklist', { start_date: '2027-02-20' });
  assert.equal(checklist.result.checklist[0].due_date, '2027-02-06');
});
