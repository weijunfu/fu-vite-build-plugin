import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import clear from 'rollup-plugin-clear';

export default {
    // 入口文件
    input: 'src/index.ts',

    // 输出配置：同时生成 cjs 和 esm
    output: [
        {
            file: 'dist/index.cjs',     // 输出 CommonJS 文件
            format: 'cjs',              // 使用 require()
            exports: 'named',            // 支持命名导出
            sourcemap: true,
        },
        {
            file: 'dist/index.mjs',     // 输出 ESM 文件
            format: 'es',                // 使用 import/export
            sourcemap: true
        }
    ],

    // 外部依赖（不打包进 dist）
    external: [
        // 如果你引入了第三方库
        /^node:.*/, // Node.js 内置模块
        'archiver',  // 明确列出你的 dependencies
        '@types/archiver',
        '@types/node',
        'typescript',
        'ts-node',
        'rollup',
        '@rollup/plugin-commonjs',
        '@rollup/plugin-node-resolve',
        'vite',
        '@vitejs/plugin-vue',
        'tslib'
    ],

    // 插件
    plugins: [
        nodeResolve({ browser: false }),    // 解析 node_modules
        commonjs(),                         // 将 CommonJS 模块转为 ESM
        typescript(),                       // 支持 ts
        clear({
            targets: ['dist'],    // 清空整个 dist 目录
            watch: true           // 在 watch 模式下也清空
        })
    ]
};