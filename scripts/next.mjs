import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { build, context } from 'esbuild';

const [command, ...args] = process.argv.slice(2);
if (command !== 'dev' && command !== 'build') {
  throw new Error('Expected dev or build.');
}

const root = fileURLToPath(new URL('../', import.meta.url));
const options = {
  absWorkingDir: root,
  entryPoints: {
    'locale-scroll': 'src/lib/browser-bootstrap/locale-scroll-entry.ts',
    'portfolio-bootstrap': 'src/lib/browser-bootstrap/index.ts',
  },
  outdir: 'public/scripts',
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  minify: command === 'build',
  logLevel: 'info',
};
const watcher = command === 'dev' ? await context(options) : undefined;
if (watcher) {
  await watcher.rebuild();
  await watcher.watch();
} else {
  await build(options);
}

const require = createRequire(import.meta.url);
const child = spawn(
  process.execPath,
  [require.resolve('next/dist/bin/next'), command, ...args],
  {
    cwd: root,
    stdio: 'inherit',
  },
);
const interrupt = () => child.kill('SIGINT');
const terminate = () => child.kill('SIGTERM');
process.on('SIGINT', interrupt);
process.on('SIGTERM', terminate);

child.on('error', async (error) => {
  console.error(error);
  await watcher?.dispose();
  process.exitCode = 1;
});
child.on('exit', async (code, signal) => {
  process.off('SIGINT', interrupt);
  process.off('SIGTERM', terminate);
  await watcher?.dispose();
  process.exitCode = code ?? (signal === 'SIGINT' ? 130 : 1);
});
