const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ReplaceInFileWebpackPlugin = require('replace-in-file-webpack-plugin');
const RemovePlugin = require('remove-files-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: path.resolve(__dirname, './src/index.js'),
  output: {
    path: path.resolve(__dirname, './dist'),
    filename: 'bundle.js',
  },
  devServer: {
    static: path.resolve(__dirname, './dist'),
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'styles.css',
    }),
    new ReplaceInFileWebpackPlugin([
      {
        dir: 'dist',
        test: [/\.css$/, /\.scss/],
        rules: [
          {
            search: /version/gi,
            replace: '1.0.0',
          },
          {
            search: '../fonts/fontawesome',
            replace: './assets/fonts/fontawesome',
          },
        ],
      },
    ]),
    new RemovePlugin({
      before: {
        include: ['./dist'],
      },
      watch: {
        // parameters for "before watch compilation" stage.
      },
      after: {
        test: [
          {
            folder: 'dist',
            method: (absoluteItemPath) => {
              return new RegExp(
                /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
                'm'
              ).test(absoluteItemPath);
            },
            recursive: false,
          },
        ],
      },
    }),
    new CopyPlugin({
      patterns: [{ from: 'src/scss', to: 'scss' }, 'src/styles.scss'],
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
        test: /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              name: '[name].[ext]',
              outputPath: 'assets/fonts/',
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
          },
          {
            loader: 'resolve-url-loader',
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
