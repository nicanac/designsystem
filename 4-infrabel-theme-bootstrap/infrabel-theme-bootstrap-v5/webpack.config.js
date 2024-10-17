const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const webpack = require('webpack');
const RtlCssPlugin = require('rtlcss-webpack-plugin');
module.exports = {
  entry: {
    'infrabel-bootstrap': ['./src/js/main.js', 'webpack-hot-middleware/client']
  },
  output: {
    filename: 'js/[name].js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/dist/',
  },
  devtool: isProd ? 'source-map' : 'eval', // Mode source maps rapide en développement
  module: {
    rules: [
      {
        test: /\.(scss|css)$/,
        use: [
          isProd ? MiniCssExtractPlugin.loader : 'style-loader', // HMR pour CSS en développement
          {
            loader: 'css-loader',
            options: {
              url: false,
            },
          },
          {
            loader: 'sass-loader',
            options: {
              sourceMap: true,
            },
          },
        ],
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
            cacheDirectory: true, // Active le cache pour accélérer Babel
            cacheCompression: false,
            compact: false,
          },
        },
      },
    ],
  },
  plugins: [
    ...(isProd ? [new CleanWebpackPlugin()] : []), // Clean uniquement en production
    new MiniCssExtractPlugin({
      filename: 'css/[name].css',
    }),
    new RtlCssPlugin({
      filename: 'css/[name].rtl.css' // Custom RTL CSS file name
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: 'src/assets', to: 'assets' },
        { from: 'README.md', to: 'README.md' },
        { from: 'CHANGELOG.md', to: 'CHANGELOG.md' },
        { from: 'package.json', to: 'package.json' },
        { from: 'src/js', to: 'dist/js' },
        { from: 'src/scss', to: 'dist/scss' },

      ]
    }),
    new webpack.HotModuleReplacementPlugin(),
    new webpack.NoEmitOnErrorsPlugin(),
  ],
  mode: isProd ? 'production' : 'development',
  stats: {
    all: false, // Réduction des stats pour un affichage plus léger
    errors: true,
    warnings: true,
    errorDetails: true, // Afficher les détails des erreurs
  },
};
