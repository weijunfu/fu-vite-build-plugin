'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var archiver = require('archiver');
var fs = require('fs');
var path = require('path');

function zipPlugin(options = {}) {
    const { filename = 'dist', format = 'zip', sourceDir = 'dist', outputDir = '.', cleanSource = false, onArchiveStart, onArchiveEnd, } = options;
    const ensureOutputDir = () => {
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }
    };
    return {
        name: 'fu-vite-build-plugin',
        closeBundle() {
            if (process.env.NODE_ENV === 'production' || !process.env.ROLLUP_WATCH) {
                console.log(`📦 开始打包 ${sourceDir} 目录为 ${format} ...`);
                if (onArchiveStart) {
                    onArchiveStart();
                }
                ensureOutputDir();
                const sourcePath = path.resolve(sourceDir);
                const outputPath = path.resolve(outputDir, filename);
                if (!fs.existsSync(sourcePath)) {
                    console.error(`❌ 源目录不存在: ${sourcePath}`);
                    return;
                }
                const output = fs.createWriteStream(outputPath);
                let config = {};
                switch (format) {
                    case 'tar':
                        config = {
                            gzip: true,
                            gzipOptions: { level: 9 }
                        };
                        break;
                    case 'zip':
                    default:
                        config = {
                            zlib: { level: 9 }
                        };
                        break;
                }
                const archive = archiver(format, config);
                output.on('close', () => {
                    console.log(`✅ ZIP 打包完成: ${outputPath}`);
                    console.log(`📦 文件大小: ${(archive.pointer() / 1024 / 1024).toFixed(2)} MB`);
                    if (cleanSource) {
                        fs.rmSync(sourceDir, { recursive: true, force: true });
                        console.log(`🗑️  已删除源目录 ${sourceDir}`);
                    }
                    if (onArchiveEnd) {
                        onArchiveEnd();
                    }
                });
                archive.on('error', (err) => {
                    console.error('❌ 打包过程中发生错误:', err.message);
                    throw err;
                });
                archive.pipe(output);
                archive.directory(sourcePath, false);
                archive.finalize();
            }
        },
        buildStart() {
            const zipPath = path.resolve(outputDir, filename);
            if (fs.existsSync(zipPath)) {
                fs.unlinkSync(zipPath);
                console.log(`🗑️ 已删除旧的 ZIP 文件: ${zipPath}`);
            }
        },
    };
}

exports.default = zipPlugin;
//# sourceMappingURL=index.cjs.map
