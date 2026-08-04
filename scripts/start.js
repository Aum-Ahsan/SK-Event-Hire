import { spawn } from 'node:child_process';
import path from 'node:path';

process.env.WRANGLER_LOG_PATH = '.wrangler/wrangler.log';

const vinextBin = path.resolve('node_modules', 'vinext', 'dist', 'cli.js');

const child = spawn(process.execPath, [vinextBin, 'start', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: process.env,
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
