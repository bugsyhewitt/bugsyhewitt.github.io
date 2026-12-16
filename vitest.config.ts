import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
    // Node 25+ ships its own global localStorage, which shadows jsdom's and is
    // undefined without --localstorage-file. Turn it off so jsdom's is used.
    execArgv: ['--no-experimental-webstorage'],
  },
});
