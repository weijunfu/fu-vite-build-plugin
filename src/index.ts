import { Plugin } from 'vite';
import archiver from 'archiver';
import fs from 'fs';
import path from 'path';


// 插件配置选项接口
interface ArchivePluginOptions {
    /**
     * 打包输出的文件名（不含扩展名）
     * @default 'dist'
     */
    filename?: string;
    /**
     * 打包格式：'zip' | 'tar'
     * @default 'zip'
     */
    format?: 'zip' | 'tar';
    /**
     * 源目录，即 Vite 构建输出的目录
     * @default 'dist'
     */
    sourceDir?: string;
    /**
     * 输出目录，打包文件存放位置
     * @default 与源目录同级
     */
    outputDir?: string;
    /**
     * 是否在打包后删除源目录
     * @default false
     */
    cleanSource?: boolean;
    /**
     * 自定义打包钩子，在打包开始前执行
     */
    onArchiveStart?: () => void;
    /**
     * 自定义打包钩子，在打包完成后执行
     */
    onArchiveEnd?: () => void;
}

/**
 * Vite 插件：在构建完成后将指定目录打包为 ZIP
 * @param {Object} options
 * @param {string} options.sourceDir - 要打包的源目录（默认 'dist'）
 * @param {string} options.outputFileName - 输出的 zip 文件名（默认 'build.zip'）
 * @param {string} options.outputDir - zip 输出目录（默认与 sourceDir 同级）
 */
export default function zipPlugin(options:ArchivePluginOptions  = {}): Plugin {
    
    const {
        filename = 'dist',
        format = 'zip',
        sourceDir = 'dist',
        outputDir = '.', // 默认输出项目根目录
        cleanSource = false,
        onArchiveStart,
        onArchiveEnd,
    } = options;

    // 确保输出目录存在
    const ensureOutputDir = () => {
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }
    };

    return {
        name: 'fu-vite-build-plugin', // 插件名称

        // 构建成功时标记
        closeBundle() {
            // 避免在监视模式下重复打包
            if (process.env.NODE_ENV === 'production' || !process.env.ROLLUP_WATCH) {
                console.log(`📦 开始打包 ${sourceDir} 目录为 ${format} ...`);

                // 执行自定义开始钩子
                if (onArchiveStart) {
                    onArchiveStart();
                }

                // 确保输出目录存在
                ensureOutputDir();

                const sourcePath = path.resolve(sourceDir);
                const outputPath = path.resolve(outputDir, filename);

                // 检查源目录是否存在
                if (!fs.existsSync(sourcePath)) {
                    console.error(`❌ 源目录不存在: ${sourcePath}`);
                    return;
                }

                const output = fs.createWriteStream(outputPath);

                let config = {}
                switch(format) {
                    case 'tar':
                        config = {
                            gzip: true, // 启用 GZIP 压缩
                            gzipOptions: { level: 9 }
                        }
                        break;
                    case 'zip':
                    default:
                        config = {
                            zlib: { level: 9 }
                        }
                        break;
                }

                const archive = archiver(format, config);

                // 监听写入流关闭事件
                output.on('close', () => {
                    console.log(`✅ ZIP 打包完成: ${outputPath}`);
                    console.log(`📦 文件大小: ${(archive.pointer() / 1024 / 1024).toFixed(2)} MB`);

                    // 删除源目录（如果配置）
                    if (cleanSource) {
                        fs.rmSync(sourceDir, { recursive: true, force: true });
                        console.log(`🗑️  已删除源目录 ${sourceDir}`);
                    }

                    // 执行自定义结束钩子
                    if (onArchiveEnd) {
                        onArchiveEnd();
                    }
                });

                // 监听归档错误
                archive.on('error', (err) => {
                    console.error('❌ 打包过程中发生错误:', err.message);
                    throw err;
                });

                // 将输出流与归档对象关联
                archive.pipe(output);

                // 添加整个目录到归档，`false` 表示不包含顶层目录名
                archive.directory(sourcePath, false);

                // 完成归档
                archive.finalize();
            }
        },

        // 可选：在构建开始前清除之前的 zip（可选增强体验）
        buildStart() {
            const zipPath = path.resolve(outputDir, filename);

            if (fs.existsSync(zipPath)) {
                fs.unlinkSync(zipPath);
                console.log(`🗑️ 已删除旧的 ZIP 文件: ${zipPath}`);
            }
        },
    };
}