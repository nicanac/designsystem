const path = require('path');
const ReplaceInFileWebpackPlugin = require('replace-in-file-webpack-plugin');
const RemovePlugin = require('remove-files-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: [
    path.resolve(__dirname, './src/index.js'),
    // path.resolve(
    //   __dirname,
    //   './node_modules/@fortawesome/fontawesome-free/js/fontawesome.min.js'
    // ),
    // path.resolve(
    //   __dirname,
    //   './node_modules/@fortawesome/fontawesome-free/js/regular.min.js'
    // ),
    // path.resolve(
    //   __dirname,
    //   './node_modules/@fortawesome/fontawesome-free/css/svg-with-js.min.css'
    // ),
  ],
  output: {
    path: path.resolve(__dirname, './test'),
    filename: 'index.js',
  },
  devServer: {
    static: path.resolve(__dirname, './test'),
  },
  devtool: 'eval-source-map',
  plugins: [
    new CopyPlugin({
      patterns: [
        {
          from: 'src/assets/',
          to: 'assets/',
        },
        { from: './src/index.html', to: 'index.html' },
      ],
    }),
    new ReplaceInFileWebpackPlugin([
      {
        dir: 'test',
        files: ['index.js'],
        rules: [
          {
            search: /\.\.\/\.\.\/assets\/fonts/gi,
            replace: './assets/fonts',
          },
          {
            search: /\.\/webfonts/gi,
            replace: './node_modules/@fortawesome/fontawesome-free/webfonts',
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
      {
        test: /\.(scss|css)$/,
        use: [
          'style-loader',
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
