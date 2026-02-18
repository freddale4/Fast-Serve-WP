/*
* User webpack settings file. You can add your own settings here.
* Changes from this file will be merged into the base webpack configuration file.
* This file will not be overwritten by the subsequent spfx-fast-serve calls.
*/

// you can add your project related webpack configuration here, it will be merged using webpack-merge module
// i.e. plugins: [new webpack.Plugin()]
const path = require("path");

const cssLoader = require.resolve('css-loader');

const themedLoader = {
  loader: require.resolve('@microsoft/loader-load-themed-styles'),
  options: {
      async: true
  }
};

// you can add your project related webpack configuration here, it will be merged using webpack-merge module
// i.e. plugins: [new webpack.Plugin()]
const webpackConfig = {
  resolve: {
    alias: {
      "@app": path.resolve(__dirname, "..", "src/webparts/fastServeWp/"),
      "@src": path.resolve(__dirname, "..", "src")
    }
  },
  module: {
    rules: [
      {
        use: [{
          loader: require.resolve('file-loader'),
          options: {
            name: '[name]_[hash].[ext]',
            esModule: false
          }
        }],
        test: /\.(jpe?g|png|woff|woff2|eot|ttf|svg|gif|dds)$/i
      },
      // {
      //   test: /\.css$/i,
      //   loader: cssLoader,
      //   options: {
      //     url: true,
      //   },
      // },
      // {
      //   use: [{
      //     loader: "style-loader!css-loader",

      //     // { test: /\.css$/, loader: "style-loader!css-loader" },
      //     // { test: /\.(eot|svg|ttf|woff|woff2)$/, loader: 'file?name=src/css/[name].[ext]' }
      //   }]
      // }

      //   {
      //     test: /\.css$/,
      //     use: [
      //         themedLoader,
      //         {
      //             loader: cssLoader,
      //             options: {
      //                 esModule: false,
      //                 modules: false
      //             }
      //         }
      //     ]
      // },
    ]
  },
}

// for even more fine-grained control, you can apply custom webpack settings using below function
const transformConfig = function (initialWebpackConfig) {
  // transform the initial webpack config here, i.e.
  // initialWebpackConfig.plugins.push(new webpack.Plugin()); etc.

  return initialWebpackConfig;
}
// console.log(webpackConfig)
module.exports = {
  webpackConfig,
  transformConfig,

}