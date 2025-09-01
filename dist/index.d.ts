import { Plugin } from 'vite';
interface ArchivePluginOptions {
    filename?: string;
    format?: 'zip' | 'tar';
    sourceDir?: string;
    outputDir?: string;
    cleanSource?: boolean;
    onArchiveStart?: () => void;
    onArchiveEnd?: () => void;
}
export default function zipPlugin(options?: ArchivePluginOptions): Plugin;
export {};
//# sourceMappingURL=index.d.ts.map