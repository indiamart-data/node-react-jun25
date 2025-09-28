const { merge } = require('webpack-merge');
const commonConfig = require('./webpack.common.js');
const paths = require('./paths');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = function (env) {
    return merge(commonConfig(env), {
        mode: 'production',

        output: {
            path: paths.appBuildPath,
            publicPath: './',
            filename: `${paths.outputJSPath}[name].[hash].js`,
            chunkFilename: `${paths.outputJSPath}[id].[hash].chunk.js`,
            clean: true
        },

        optimization: {
            minimize: true,
            minimizer: [new TerserPlugin()]
        }
    });
}