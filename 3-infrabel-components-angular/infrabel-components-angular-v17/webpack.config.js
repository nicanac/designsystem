const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ReplaceInFileWebpackPlugin = require('replace-in-file-webpack-plugin');
const RemovePlugin = require('remove-files-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: path.resolve(
    __dirname,
    './projects/infrabel-components-angular/src/styles.scss',
  ),
  output: {
    path: path.resolve(
      __dirname,
      './projects/infrabel-components-angular/src/extract',
    ),
  },
  devServer: {
    static: path.resolve(
      __dirname,
      './projects/infrabel-components-angular/src',
    ),
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'styles.min.css',
    }),
    new RemovePlugin({
      after: {
        include: [
          './projects/infrabel-components-angular/src/extract/main.js',
          './projects/infrabel-components-angular/extract/styles.scss',
        ],
      },
    }),
  ],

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
    ],
  },
};
