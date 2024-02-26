import type { Config } from 'jest';

const config: Config = {
  verbose: true,
  collectCoverage: true,
  testEnvironment: 'jsdom',
};

export default config;
