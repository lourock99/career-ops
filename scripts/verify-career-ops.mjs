#!/usr/bin/env node
// Executable verification driver for career-ops offline tracker & pipeline scripts.
// Subcommands:
//   doctor [--root .]
//   run-cli [--root .] [--evidence-dir /tmp/verify-evidence/career-ops]
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DEFAULT_EVIDENCE_DIR = '/tmp/verify-evidence/career-ops';
const REQUIRED_SCRIPTS = [
  'verify-pipeline.mjs',
  'normalize-statuses.mjs',
  'dedup-tracker.mjs',
  'merge-tracker.mjs',
  'doctor.mjs',
];
const OPTIONAL_USER_FILES = ['cv.md', 'config/profile.yml', 'portals.yml'];

export const SYNTHETIC_APPLICATIONS_MD = [
  '# Applications',
  '',
  '| # | Date | Company | Role | Score | Status | PDF | Report | Notes |',
  '|---|------|---------|------|-------|--------|-----|--------|-------|',
  '| 1 | 2026-12-20 | Acme Verify Corp | Staff Cloud Platform Engineer | 4.50/5 | Evaluada | N/A | N/A | first entry |',
  '| 2 | 2026-12-21 | Acme Verify Corp | Staff Cloud Platform Engineer | 4.20/5 | Applied | N/A | N/A | duplicate entry |',
  '| 3 | 2026-12-22 | Beta Verify Labs | Principal Systems Engineer | 3.80/5 | **Interview** | N/A | N/A | bold status |',
  '',
].join('\n');

function parseFlags(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i += 1;
      }
    } else {
      positional.push(arg);
    }
  }
  return { positional, flags };
}

export function analyzeDoctorState(rootDir) {
  const nodeMajor = Number(process.versions.node.split('.')[0]);
  const checks = [];
  checks.push({
    name: 'node_version',
    ok: nodeMajor >= 18,
    detail: `v${process.versions.node}`,
  });
  checks.push({
    name: 'states_yml',
    ok: existsSync(path.join(rootDir, 'templates', 'states.yml')),
    detail: 'templates/states.yml',
  });
  for (const script of REQUIRED_SCRIPTS) {
    checks.push({
      name: `script_${script}`,
      ok: existsSync(path.join(rootDir, script)),
      detail: script,
    });
  }
  checks.push({
    name: 'fonts_dir',
    ok: existsSync(path.join(rootDir, 'fonts')),
    detail: 'fonts/',
  });
  const optionalUserFiles = OPTIONAL_USER_FILES.map((rel) => ({
    path: rel,
    present: existsSync(path.join(rootDir, rel)),
  }));
  return {
    ok: checks.every((c) => c.ok),
    rootDir,
    checks,
    optionalUserFiles,
  };
}

export function summarizeApplicationsMarkdown(markdown) {
  const rows = [];
  for (const line of markdown.split('\n')) {
    if (!line.startsWith('|')) continue;
    const parts = line.split('|').map((s) => s.trim());
    if (parts.length < 9) continue;
    const num = Number.parseInt(parts[1], 10);
    if (Number.isNaN(num)) continue;
    rows.push({
      num,
      company: parts[3],
      role: parts[4],
      score: parts[5],
      status: parts[6],
      notes: parts[9] || '',
    });
  }
  return rows;
}

function runNodeScript(scriptPath, cwd, args = []) {
  const res = spawnSync(process.execPath, [scriptPath, ...args], {
    cwd,
    encoding: 'utf8',
  });
  return {
    exitCode: res.status ?? -1,
    stdout: res.stdout || '',
    stderr: res.stderr || '',
  };
}

function runCliProof(rootDir, evidenceDir) {
  mkdirSync(evidenceDir, { recursive: true });
  const tempDir = mkdtempSync(path.join(os.tmpdir(), 'career-ops-verify-'));
  try {
    mkdirSync(path.join(tempDir, 'data'), { recursive: true });
    mkdirSync(path.join(tempDir, 'templates'), { recursive: true });
    mkdirSync(path.join(tempDir, 'reports'), { recursive: true });
    mkdirSync(path.join(tempDir, 'batch', 'tracker-additions'), { recursive: true });

    for (const script of ['verify-pipeline.mjs', 'normalize-statuses.mjs', 'dedup-tracker.mjs']) {
      copyFileSync(path.join(rootDir, script), path.join(tempDir, script));
    }
    copyFileSync(path.join(rootDir, 'templates', 'states.yml'), path.join(tempDir, 'templates', 'states.yml'));

    const appsPath = path.join(tempDir, 'data', 'applications.md');
    writeFileSync(appsPath, SYNTHETIC_APPLICATIONS_MD, 'utf8');

    const beforeRows = summarizeApplicationsMarkdown(SYNTHETIC_APPLICATIONS_MD);
    const normalizeDry = runNodeScript(path.join(tempDir, 'normalize-statuses.mjs'), tempDir, ['--dry-run']);
    const normalizeApply = runNodeScript(path.join(tempDir, 'normalize-statuses.mjs'), tempDir);
    const afterNormalize = readFileSync(appsPath, 'utf8');
    const afterNormalizeRows = summarizeApplicationsMarkdown(afterNormalize);

    const dedupDry = runNodeScript(path.join(tempDir, 'dedup-tracker.mjs'), tempDir, ['--dry-run']);
    const dedupApply = runNodeScript(path.join(tempDir, 'dedup-tracker.mjs'), tempDir);
    const afterDedup = readFileSync(appsPath, 'utf8');
    const afterDedupRows = summarizeApplicationsMarkdown(afterDedup);

    const verifyAfter = runNodeScript(path.join(tempDir, 'verify-pipeline.mjs'), tempDir);

    const statusesNormalized = afterNormalizeRows.every((r) => !r.status.includes('**') && r.status !== 'Evaluada');
    const duplicateCollapsed = afterDedupRows.length === 2;
    const advancedStatusPreserved = afterDedupRows.some((r) => r.company === 'Acme Verify Corp' && r.status === 'Applied');
    const pipelinePassed = verifyAfter.exitCode === 0;

    const transcript = [
      '=== normalize-statuses --dry-run ===',
      normalizeDry.stdout,
      normalizeDry.stderr,
      '=== normalize-statuses ===',
      normalizeApply.stdout,
      normalizeApply.stderr,
      '=== dedup-tracker --dry-run ===',
      dedupDry.stdout,
      dedupDry.stderr,
      '=== dedup-tracker ===',
      dedupApply.stdout,
      dedupApply.stderr,
      '=== verify-pipeline ===',
      verifyAfter.stdout,
      verifyAfter.stderr,
    ].join('\n');
    writeFileSync(path.join(evidenceDir, 'cli-transcript.txt'), transcript, 'utf8');

    const proof = {
      ok:
        normalizeDry.exitCode === 0 &&
        normalizeApply.exitCode === 0 &&
        dedupDry.exitCode === 0 &&
        dedupApply.exitCode === 0 &&
        statusesNormalized &&
        duplicateCollapsed &&
        advancedStatusPreserved &&
        pipelinePassed,
      isolatedTempDirUsed: true,
      beforeCount: beforeRows.length,
      afterNormalizeRows,
      afterDedupRows,
      assertions: {
        statusesNormalized,
        duplicateCollapsed,
        advancedStatusPreserved,
        pipelinePassed,
      },
      exitCodes: {
        normalizeDry: normalizeDry.exitCode,
        normalizeApply: normalizeApply.exitCode,
        dedupDry: dedupDry.exitCode,
        dedupApply: dedupApply.exitCode,
        verifyAfter: verifyAfter.exitCode,
      },
    };
    writeFileSync(path.join(evidenceDir, 'cli-proof.json'), JSON.stringify(proof, null, 2) + '\n', 'utf8');
    console.log(JSON.stringify(proof, null, 2));
    if (!proof.ok) process.exit(1);
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const { flags } = parseFlags(rest);
  const rootDir = typeof flags.root === 'string' ? path.resolve(flags.root) : process.cwd();
  const evidenceDir = typeof flags['evidence-dir'] === 'string' ? flags['evidence-dir'] : DEFAULT_EVIDENCE_DIR;

  switch (cmd) {
    case 'doctor': {
      const report = analyzeDoctorState(rootDir);
      console.log(JSON.stringify(report, null, 2));
      process.exit(report.ok ? 0 : 1);
      return;
    }
    case 'run-cli':
      runCliProof(rootDir, evidenceDir);
      return;
    default:
      throw new Error('Usage: node scripts/verify-career-ops.mjs <doctor | run-cli> [--root .] [--evidence-dir <dir>]');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  try {
    main();
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}
