const config = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-typescript', { targets: { node: 'current' } }],
  ],
  plugins: [
    [
      '@babel/plugin-proposal-decorators',
      { version: '2023-05', targets: { node: 'current' } },
    ],
  ],
};
module.exports = config;
