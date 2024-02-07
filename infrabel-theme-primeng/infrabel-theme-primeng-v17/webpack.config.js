const path = require("path");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const ReplaceInFileWebpackPlugin = require("replace-in-file-webpack-plugin");
const RemovePlugin = require("remove-files-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
  entry: [
    path.resolve(
      __dirname,
      "./node_modules/@fortawesome/fontawesome-free/css/all.min.css"
    ),

    path.resolve(__dirname, "./src/index.js"),
  ],
  output: {
    path: path.resolve(__dirname, "../dist/infrabel-theme-primeng-v17"),
    filename: "bundle.js",
  },
  devServer: {
    static: path.resolve(__dirname, "../dist/infrabel-theme-primeng-v17"),
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: "src/scss", to: "scss" },
        {
          from: "node_modules/@fortawesome/fontawesome-free/webfonts/",
          to: "assets/fonts",
        },
        { from: "src/assets/fonts/", to: "assets/fonts" },
        { from: "src/styles.scss", to: "styles.scss", force: true },
        "package.json",
        ".npmrc",
      ],
    }),
    new MiniCssExtractPlugin({
      filename: "styles.min.css",
    }),
    new ReplaceInFileWebpackPlugin([
      {
        dir: "../dist/infrabel-theme-primeng-v17",
        test: [/\.css$/],
        rules: [
          {
            search: /\.\.\/webfonts/gi,
            replace: "./assets/fonts",
          },
          {
            search: /\.\.\/\.\.\/assets\/fonts\/inter.woff2/gi,
            replace: "./assets/fonts/inter.woff2",
          },
        ],
      },
      {
        dir: "../dist/infrabel-theme-primeng-v17",
        test: [/\.scss$/],
        rules: [
          {
            search: '@import "@infrabel/infrabel-designsystem/styles";',
            replace: "",
          },
        ],
      },
    ]),
    new RemovePlugin({
      before: {
        include: ["../dist/infrabel-theme-primeng-v17"],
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
