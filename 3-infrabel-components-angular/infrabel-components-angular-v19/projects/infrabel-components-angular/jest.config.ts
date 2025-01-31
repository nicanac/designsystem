import type { Config } from 'jest';
// @ts-ignore
globalThis.ngJest = {
  skipNgcc: true,
  tsconfig: 'tsconfig.spec.json', // this is the project root tsconfig
};
const config: Config = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  verbose: true,
  collectCoverage: true,
  resetMocks: true,
  restoreMocks: true,
  coverageDirectory: '../coverage',
  testEnvironment: '@happy-dom/jest-environment',
  transform: {
    '^.+\\.(ts|mjs|js|html)$': 'jest-preset-angular',
  },
  modulePaths: ['<rootDir>'],
  transformIgnorePatterns: ['node_modules/?!(.*\\.mjs$|@ngneat)'],
};

export default config;

