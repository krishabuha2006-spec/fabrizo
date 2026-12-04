import { spawn } from 'child_process';

const isWin = process.platform === 'win32';
const webPort = process.env.PORT || '3000';
const backendPort = process.env.BACKEND_PORT || '5000';

const backend = spawn('node', ['backend/src/index.js'], {
  stdio: 'inherit',
  env: { ...process.env, PORT: backendPort, NODE_ENV: 'production' },
});

const frontend = spawn(
  isWin ? 'npx.cmd' : 'npx',
  ['next', 'start', '-p', webPort],
  {
    cwd: 'frontend',
    stdio: 'inherit',
    shell: isWin,
    env: {
      ...process.env,
      NODE_ENV: 'production',
      BACKEND_URL: `http://127.0.0.1:${backendPort}`,
    },
  }
);

function shutdown() {
  backend.kill();
  frontend.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
