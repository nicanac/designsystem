const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const webpack = require('webpack');
const { main } = require('@popperjs/core');

module.exports = {
  entry: {
    nav: ['./src/js/entry/nav.js', 'webpack-hot-middleware/client'],
    'side-nav': ['./src/js/entry/side-nav.js', 'webpack-hot-middleware/client'],
    'buttons': ['./src/js/entry/buttons.js', 'webpack-hot-middleware/client'],
    'cards': ['./src/js/entry/cards.js', 'webpack-hot-middleware/client'],
    'main': ['./src/js/entry/main.js', 'webpack-hot-middleware/client']
  },
  output: {
    filename: 'js/[name].js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/dist/'
  },
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          'sass-loader'
        ]
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      }
    ]
  },
  plugins: [
    new CleanWebpackPlugin(),
    new MiniCssExtractPlugin({
      filename: 'css/[name].css'
    }),
    new webpack.HotModuleReplacementPlugin(),
    new webpack.NoEmitOnErrorsPlugin()
  ],
  mode: 'development'
};
