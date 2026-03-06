// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './src/main.js', // 你的入口文件
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  devServer: {
    // static: './dist',
    static: './public',  // 或 static: path.resolve(__dirname, 'public')
    open: true,
    port: 5173 // 用回 vite 端口也可以
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          }
        }
      },
      {
        test: /\.json$/,
        type: 'json',
      },
      {
        test: /\.css$/, // 如果你有用到
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|jpg|jpeg|gif|webp|svg)$/,
        type: 'asset/resource',
      },
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: 'index.html', // 会基于你原来的 HTML 创建最终页面
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), // 保留你的 @ 路径别名
    }
  }
};