const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ReplaceInFileWebpackPlugin = require('replace-in-file-webpack-plugin');
const RemovePlugin = require('remove-files-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: path.resolve(__dirname, './src/index.js'),
  output: {
    path: path.resolve(__dirname, './test'),
    filename: 'index.js',
  },
  devServer: {
    static: path.resolve(__dirname, './test'),
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        // {
        //   from: 'node_modules/@fortawesome/fontawesome-free/webfonts/',
        //   to: 'assets/fonts',
        // },
        {
          from: 'src/assets/fonts/',
          to: 'assets/fonts/',
        },
        { from: 'index.html', to: 'index.html' },
        // { from: 'src/styles.scss', to: 'styles.scss', force: true },
      ],
    }),
    // new MiniCssExtractPlugin({
    //   filename: 'styles.min.css',
    // }),
    new ReplaceInFileWebpackPlugin([
      {
        dir: 'test',
        files: ['index.js'],
        rules: [
          {
            search: /\.\.\/\.\.\/assets\/fonts/gi,
            replace: './assets/fonts',
          },
        ],
      },
    ]),
    new RemovePlugin({
      before: {
        include: ['./test'],
      },
      watch: {},
      after: {},
    }),
  ],
  module: {
    rules: [
      // {
      //   test: /.scss$/,
      //   use: [
      //     {
      //       loader: 'file-loader',
      //       options: {
      //         name: '[name].[ext]',
      //       },
      //     },
      //   ],
      // },
      {
        test: /\.(scss|css)$/,
        use: [
          'style-loader',
          // MiniCssExtractPlugin.loader,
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
