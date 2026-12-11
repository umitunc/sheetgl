/// <reference types="node" />
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const CLI_PATH = path.resolve(process.cwd(), 'bin/cli.mjs');

describe('SheetGL CLI (bin/cli.mjs)', () => {
  it('prints diagnostics cleanly with doctor command', () => {
    const output = execFileSync(process.execPath, [CLI_PATH, 'doctor'], {
      encoding: 'utf8',
    });
    expect(output).toContain('SheetGL');
    expect(output).toContain('Node.js Runtime');
  });

  it('prints help output with --help', () => {
    const output = execFileSync(process.execPath, [CLI_PATH, '--help'], {
      encoding: 'utf8',
    });
    expect(output).toContain('SheetGL');
  });
});
