import assert from 'node:assert/strict';
import test from 'node:test';
import path from 'node:path';
import {
  analyzeDoctorState,
  summarizeApplicationsMarkdown,
  SYNTHETIC_APPLICATIONS_MD,
} from './verify-career-ops.mjs';

test('analyzeDoctorState passes on the repository root', () => {
  const report = analyzeDoctorState(path.resolve('.'));
  assert.equal(report.ok, true);
  assert.ok(report.checks.some((c) => c.name === 'states_yml' && c.ok));
  assert.ok(Array.isArray(report.optionalUserFiles));
});

test('summarizeApplicationsMarkdown parses synthetic tracker rows', () => {
  const rows = summarizeApplicationsMarkdown(SYNTHETIC_APPLICATIONS_MD);
  assert.equal(rows.length, 3);
  assert.equal(rows[0].status, 'Evaluada');
  assert.equal(rows[1].company, 'Acme Verify Corp');
  assert.equal(rows[2].status, '**Interview**');
});

test('analyzeDoctorState fails cleanly on empty directory', () => {
  const report = analyzeDoctorState('/tmp/nonexistent-career-ops-check-dir');
  assert.equal(report.ok, false);
});
