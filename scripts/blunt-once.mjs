import { spawn } from 'node:child_process';

/**
 * Runs `@ngblaylock/blunt-images` once for production builds.
 * `blunt-images` opens a persistent chokidar watcher and never exits on its own,
 * so we wait until output goes idle (longer than its 3s `_metadata.json` timer)
 * before stopping it cleanly.
 */
const IDLE_MS = 4000;

const child = spawn(
  process.execPath,
  ['./node_modules/@ngblaylock/blunt-images', './blunt.config.cjs'],
  { stdio: ['ignore', 'pipe', 'pipe'] },
);

let timer;
let stopping = false;

function resetIdleTimer() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    stopping = true;
    child.kill('SIGTERM');
    process.exit(0);
  }, IDLE_MS);
}

child.stdout.on('data', (chunk) => {
  process.stdout.write(chunk);
  resetIdleTimer();
});

child.stderr.on('data', (chunk) => {
  process.stderr.write(chunk);
  resetIdleTimer();
});

child.on('exit', (code) => {
  clearTimeout(timer);
  if (!stopping) {
    process.exit(code ?? 1);
  }
});

resetIdleTimer();
