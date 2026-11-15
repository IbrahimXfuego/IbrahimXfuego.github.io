import { spawnSync } from 'node:child_process';
import data from '../content.mjs';
// Set RESUME_PYTHON to a Python executable with reportlab installed.
const python = process.env.RESUME_PYTHON || 'python';
const result = spawnSync(python, ['scripts/create_resume.py'], { input: JSON.stringify(data), encoding: 'utf8' });
if (result.stdout) console.log(result.stdout.trim());
if (result.stderr) console.error(result.stderr.trim());
if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);
