const path = require("path");
const webpack = require("webpack");
const { merge } = require("webpack-merge");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const modeConfig = (env) => require(`./build-utils/webpack.${env}`)(env);
const presetsConfig = require("./build-utils/loadPresets");

module.exports = (
  { presets } = { presets: [] },
  { mode } = { mode: "production" },
) => {
  console.log({ mode, presets });
  return merge(
    {
      mode,
      module: {
        rules: [
          {
            test: /\.js$/,
            exclude: /node_modules/,
            use: {
              loader: "babel-loader",
            },
          },
        ],
      },
      ignoreWarnings: [
        {
          module: /typescript/,
        },
      ],
      output: {
        filename: "bundle.js",
        path: path.resolve(__dirname, "dist"),
      },
      plugins: [
        new HtmlWebpackPlugin({ template: "./src/index.html" }),
        new webpack.ProgressPlugin(),
      ],
    },
    modeConfig(mode),
    presetsConfig({ mode, presets }),
  );
};
