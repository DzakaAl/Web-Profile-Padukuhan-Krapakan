const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8080,
    host: "localhost",
    historyApiFallback: true, // Enable history API fallback for dev server
  },
  publicPath: process.env.NODE_ENV === "production" ? "./" : "/",

  // Ensure proper build configuration
  configureWebpack: {
    optimization: {
      splitChunks: {
        chunks: "all",
      },
    },
  },
});
