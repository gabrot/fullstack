/* Simple script to start backend and frontend dev servers for E2E local testing.
   It spawns the backend dev server from ../patientor-backend and the frontend Vite dev server.
   It keeps running until terminated, allowing Playwright to connect to http://localhost:5173.
*/

const { spawn } = require('child_process');

function spawnProcess(command, args, opts) {
  const p = spawn(command, args, { stdio: 'inherit', shell: true, ...opts });
  p.on('close', (code) => {
    console.log(`${command} exited with ${code}`);
    process.exit(code);
  });
  return p;
}

const { execSync } = require('child_process');

// Build backend first and then start it (use built file to avoid ESM ts-node issues)
console.log('Building backend: npm run build --prefix ../patientor-backend');
execSync('npm run build --prefix ../patientor-backend', { stdio: 'inherit' });
console.log('Starting backend: npm run start --prefix ../patientor-backend');
const backend = spawnProcess('npm', ['run', 'start', '--prefix', '../patientor-backend']);

// Start frontend (vite)
console.log('Starting frontend: npm run dev');
const frontend = spawnProcess('npm', ['run', 'dev']);

// On exit, kill children
process.on('SIGINT', () => {
  backend.kill('SIGINT');
  frontend.kill('SIGINT');
  process.exit(0);
});

process.on('SIGTERM', () => {
  backend.kill('SIGTERM');
  frontend.kill('SIGTERM');
  process.exit(0);
});

// Keep process alive
setInterval(() => {}, 1000);
