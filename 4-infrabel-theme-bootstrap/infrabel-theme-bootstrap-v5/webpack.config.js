const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const webpack = require('webpack');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
  entry: {
    'main': ['./src/js/main.js', 'webpack-hot-middleware/client?timeout=2000&reload=true'],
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
    new CopyWebpackPlugin({
      patterns: [
        { from: 'src/assets', to: 'assets' },
      ],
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
