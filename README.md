# fu-vite-build-plugin

> 基于vite的一个打包插件，可将指定目录打包成ZIP或TAR
> 常用于将vite项目构建后的产物，打包成ZIP

## Install & 安装

```shell
pnpm install -D fu-vite-build-plugin
```

## Settings & 配置

> 打包支持：zip、tar

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import fuBuildPlugin from 'fu-vite-build-plugin'

export default defineConfig({
  plugins: [
    fuBuildPlugin({
        filename: 'ui.zip',
        format: 'zip'
    }),
  ],
})
```

## 详细配置

<table>
    <thead>
        <tr>
            <th>属性</th>
            <th>说明</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>filename</td>
            <td>打包后的文件名</td>
        </tr>
        <tr>
            <td>format</td>
            <td>打包文件格式：zip、tar</td>
        </tr>
        <tr>
            <td>sourceDir</td>
            <td>指定的打包目录，默认<b>dist</b></td>
        </tr>
        <tr>
            <td>outputDir</td>
            <td>打包文件输出目录，默认项目根目录</td>
        </tr>
        <tr>
            <td>cleanSource</td>
            <td>是否在打包完成之后，清理打包的目录</td>
        </tr>
        <tr>
            <td>onArchiveStart</td>
            <td>打包开始之前，执行的钩子函数</td>
        </tr>
        <tr>
            <td>onArchiveEnd</td>
            <td>完成打包之后，执行的钩子函数</td>
        </tr>
    </tbody>
</table>
