const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ReplaceInFileWebpackPlugin = require('replace-in-file-webpack-plugin');
const RemovePlugin = require('remove-files-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const chunksCSS = [
  'infrabel-common',
  'infrabel-dark-mode',
  'infrabel-light-mode',
];
module.exports = {
  entry: [path.resolve(__dirname, './src/css.js')],
  output: {
    path: path.resolve(__dirname, '../dist/infrabel-theme-primeng-v17'),
    filename: '[name].js',
  },
  devServer: {
    static: path.resolve(__dirname, '../dist/infrabel-theme-primeng-v17'),
  },
  optimization: {
    splitChunks: {
      cacheGroups: {
        ...chunksCSS
          .map((name) => ({
            name,
            test: new RegExp(`${name}\\.s?css$`),
            chunks: 'all',
            enforce: true,
          }))
          .reduce((acc, current) => {
            acc[current.name] = current;
            return acc;
          }, {}),
      },
    },
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: 'src/scss', to: 'scss' },
        {
          from: 'node_modules/@infrabel/infrabel-designsystem/assets',
          to: 'assets',
        },
        {
          from: 'node_modules/primeng/resources/images',
          to: 'assets/images',
        },
        {
          from: 'src/infrabel-common.scss',
          to: 'infrabel-common.scss',
          force: true,
        },
        {
          from: 'src/infrabel-dark-mode.scss',
          to: 'infrabel-dark-mode.scss',
          force: true,
        },
        {
          from: 'src/infrabel-light-mode.scss',
          to: 'infrabel-light-mode.scss',
          force: true,
        },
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
      filename: ({ chunk }) => `${chunk.name.replace('/js/', '/css/')}.min.css`,
    }),
    new ReplaceInFileWebpackPlugin([
      {
        dir: '../dist/infrabel-theme-primeng-v17',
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
          {
            search: /\.\/images/gi,
            replace: './assets/images',
          },
        ],
      },
    ]),
    new RemovePlugin({
      before: {
        include: ['../dist/infrabel-theme-primeng-v17'],
        allowRootAndOutside: true,
      },
      after: {
        include: [
          '../dist/infrabel-theme-primeng-v17/main.js',
          '../dist/infrabel-theme-primeng-v17/infrabel-common.js',
          '../dist/infrabel-theme-primeng-v17/infrabel-dark-mode.js',
          '../dist/infrabel-theme-primeng-v17/infrabel-light-mode.js',
        ],
        allowRootAndOutside: true,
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
