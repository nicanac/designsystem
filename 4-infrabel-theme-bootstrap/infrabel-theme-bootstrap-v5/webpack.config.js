const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const webpack = require('webpack');
const { main } = require('@popperjs/core');

module.exports = {
  entry: {
    // 'theme': ['./src/js/entry/theme.js', 'webpack-hot-middleware/client'],
    // 'nav': ['./src/js/entry/nav.js', 'webpack-hot-middleware/client'],
    // 'side-nav': ['./src/js/entry/side-nav.js', 'webpack-hot-middleware/client'],
    // 'buttons': ['./src/js/entry/buttons.js', 'webpack-hot-middleware/client'],
    // 'cards': ['./src/js/entry/cards.js', 'webpack-hot-middleware/client'],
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
        test: /.scss$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              name: '[name].[ext]',
            },
          },
        ],
      },
      {
        test: /\.(scss|css)$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: {
              url: false,
            },
          },
          {
            loader: 'sass-loader',
            options: {
              sourceMap: true, // <-- !!IMPORTANT!!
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
    new CopyWebpackPlugin({
      patterns: [
        { from: 'src/assets', to: 'assets' }
      ]
    }),
    new webpack.HotModuleReplacementPlugin(),
    new webpack.NoEmitOnErrorsPlugin()
  ],
  mode: 'development',
  stats: {
    errorDetails: true // Enable detailed error information
  }
};
