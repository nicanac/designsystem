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
    new CopyPlugin({
      patterns: [
        { from: 'src/scss', to: 'scss' },
        { from: 'node_modules/font-awesome/fonts/', to: 'assets/fonts' },
        {
          from: 'src/assets/fonts/inter.woff2',
          to: 'assets/fonts/inter.woff2',
        },
        { from: 'src/styles.scss', to: 'styles.scss', force: true },
        'package.json',
        '.npmrc',
      ],
    }),
    new MiniCssExtractPlugin({
      filename: 'styles.min.css',
    }),
    new ReplaceInFileWebpackPlugin([
      {
        dir: 'dist',
        test: [/\.css$/],
        rules: [
          {
            search: /\.\.\/fonts\/fontawesome/gi,
            replace: './assets/fonts/fontawesome',
          },
          {
            search: /\.\.\/\.\.\/assets\/fonts\/inter.woff2/gi,
            replace: './assets/fonts/inter.woff2',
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
        // test: [
        //   {
        //     folder: 'dist',
        //     method: (absoluteItemPath) => {
        //       return new RegExp(
        //         /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
        //         'm'
        //       ).test(absoluteItemPath);
        //     },
        //     recursive: false,
        //   },
        // ],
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
            // options: {
            //   url: false,
            // },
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
