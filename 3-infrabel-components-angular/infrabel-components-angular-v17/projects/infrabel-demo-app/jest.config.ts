import type { Config } from 'jest';

const config: Config = {
  verbose: true,
  collectCoverage: true,
  testEnvironment: '@happy-dom/jest-environment',
};

export default config;

