const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ReplaceInFileWebpackPlugin = require('replace-in-file-webpack-plugin');
const RemovePlugin = require('remove-files-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: [path.resolve(__dirname, './src/index.js')],
  output: {
    path: path.resolve(__dirname, './dist'),
    filename: 'bundle.js',
  },
  mode: 'production',
  devServer: {
    static: path.resolve(__dirname, './dist'),
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: 'src/scss', to: 'scss' },
        {
          from: 'src/assets/',
          to: 'assets/',
        },
        { from: 'src/styles.scss', to: 'styles.scss', force: true },
        'package.json',
        '.npmrc',
        'CHANGELOG.md',
        {
          from: path.resolve(__dirname, './README.md'),
          to: 'README.md',
          force: true,
        },
      ],
    }),
    new MiniCssExtractPlugin({
      filename: 'styles.min.css',
    }),
    new ReplaceInFileWebpackPlugin([
      {
        dir: './dist',
        test: [/\.css$/],
        rules: [
          {
            search: /\.\.\/\.\.\/\.\.\/assets/gi,
            replace: './assets',
          },
          {
            search: /\.\.\/\.\.\/assets/gi,
            replace: './assets',
          },
        ],
      },
    ]),
    new RemovePlugin({
      before: {
        include: ['./dist'],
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
