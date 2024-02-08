const path = require('path');
const ReplaceInFileWebpackPlugin = require('replace-in-file-webpack-plugin');
const RemovePlugin = require('remove-files-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: [path.resolve(__dirname, './src/index.js')],
  output: {
    path: path.resolve(__dirname, './test'),
    filename: 'index.js',
    publicPath: '/test/',
  },
  mode: 'development',
  devServer: {
    static: {
      directory: path.resolve(__dirname, 'test'),
    },
    port: 9000,
    liveReload: true /* This is not working and I don't know why */,
    hot: false,
    watchFiles: [path.resolve(__dirname, './test')],
  },
  watchOptions: {
    ignored: '/node_modules/',
    poll: 1000, // Check for changes every second
  },
  target: 'web',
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
