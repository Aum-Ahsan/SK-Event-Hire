import { spawn } from 'node:child_process';
import path from 'node:path';

process.env.WRANGLER_LOG_PATH = '.wrangler/wrangler.log';

const viteBin = path.resolve('node_modules', 'vite', 'bin', 'vite.js');

const child = spawn(process.execPath, [viteBin, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: process.env,
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
