const path = require("path");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const ReplaceInFileWebpackPlugin = require("replace-in-file-webpack-plugin");
const RemovePlugin = require("remove-files-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
  entry: path.resolve(
    __dirname,
    "./projects/infrabel-components-angular/styles.scss"
  ),
  output: {
    path: path.resolve(__dirname, "./projects/infrabel-components-angular/src"),
  },
  devServer: {
    static: path.resolve(
      __dirname,
      "./projects/infrabel-components-angular/src"
    ),
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        {
          from: "node_modules/@infrabel/infrabel-theme-primeng/assets/fonts/",
          to: "assets/fonts/",
        },
      ],
    }),
    new MiniCssExtractPlugin({
      filename: "styles.min.css",
    }),
    new RemovePlugin({
      after: {
        include: [
          "./projects/infrabel-components-angular/src/main.js",
          "./projects/infrabel-components-angular/src/styles.scss",
        ],
      },
    }),
    new ReplaceInFileWebpackPlugin([
      {
        dir: "./projects/infrabel-components-angular/src",
        test: [/\.css$/],
        rules: [
          {
            search: /\.\.\/\.\.\/\.\.\/assets\/fonts/gi,
            replace: "./assets/fonts",
          },
          {
            search: /\.\.\/\.\.\/assets\/fonts\/inter.woff2/gi,
            replace: "./assets/fonts/inter.woff2",
          },
        ],
      },
    ]),
  ],

  module: {
    rules: [
      {
        test: /.scss$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "[name].[ext]",
            },
          },
        ],
      },
      {
        test: /\.(scss|css)$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: "css-loader",
            options: {
              url: false,
            },
          },

          {
            loader: "sass-loader",
            options: {
              sourceMap: true, // <-- !!IMPORTANT!!
            },
          },
        ],
      },
    ],
  },
};
