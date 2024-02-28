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
  testEnvironment: '@happy-dom/jest-environment',
  transform: {
    '^.+\\.tsx?$': 'jest-preset-angular',
  },
};

export default config;

