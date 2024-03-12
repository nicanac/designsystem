import type { Config } from 'jest';
// @ts-ignore
globalThis.ngJest = {
  skipNgcc: true,
  tsconfig: 'projects/infrabel-components-angular/tsconfig.spec.json', // this is the lib root tsconfig
};
const config: Config = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  verbose: true,
  collectCoverage: true,
  testEnvironment: '@happy-dom/jest-environment',
  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      // required due to custom location of tsconfig.json configuration file
      // https://kulshekhar.github.io/ts-jest/docs/getting-started/options/tsconfig
      {
        tsconfig: './projects/infrabel-components-angular/tsconfig.spec.json',
      },
    ],
  },
  modulePaths: ['<rootDir>'],
};

export default config;
