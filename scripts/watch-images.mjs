/**
 * Auto-Compress Watcher
 * ─────────────────────
 * Watches the ./aseet/ folder for new or changed image files (.jpg, .jpeg, .png).
 * Automatically converts them to optimized .webp format in-place (replaces the original).
 * Also updates import paths in constants.ts to point to the new .webp file.
 *
 * Usage:  npm run watch:images
 */

import chokidar from 'chokidar';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const ASSET_DIR = path.resolve('aseet');
const CONSTANTS_FILE = path.resolve('constants.ts');
const SUPPORTED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

// Track files being processed to avoid double-triggers
const processing = new Set();

async function compressToWebp(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    if (!SUPPORTED_EXTENSIONS.includes(ext)) return;
    if (processing.has(filePath)) return;

    processing.add(filePath);

    const dir = path.dirname(filePath);
    const baseName = path.basename(filePath, ext);
    const webpPath = path.join(dir, `${baseName}.webp`);

    try {
        console.log(`\n🔄 Compressing: ${path.relative('.', filePath)}`);

        // Read and convert to webp
        const inputBuffer = fs.readFileSync(filePath);
        const webpBuffer = await sharp(inputBuffer)
            .webp({ quality: 80, effort: 4 })
            .toBuffer();

        // Write the webp file
        fs.writeFileSync(webpPath, webpBuffer);

        const originalSize = (inputBuffer.length / 1024).toFixed(1);
        const compressedSize = (webpBuffer.length / 1024).toFixed(1);
        const savings = ((1 - webpBuffer.length / inputBuffer.length) * 100).toFixed(0);

        console.log(`   ✅ ${originalSize}KB → ${compressedSize}KB (${savings}% smaller)`);
        console.log(`   📁 Saved: ${path.relative('.', webpPath)}`);

        // Update constants.ts imports
        updateConstants(filePath, webpPath);

        // Remove original file
        fs.unlinkSync(filePath);
        console.log(`   🗑️  Removed original: ${path.basename(filePath)}`);

    } catch (err) {
        console.error(`   ❌ Failed: ${err.message}`);
    } finally {
        processing.delete(filePath);
    }
}

function updateConstants(oldPath, newPath) {
    if (!fs.existsSync(CONSTANTS_FILE)) return;

    let content = fs.readFileSync(CONSTANTS_FILE, 'utf-8');

    // Build relative import paths (from project root)
    const oldRelative = `./${path.relative('.', oldPath).replace(/\\/g, '/')}`;
    const newRelative = `./${path.relative('.', newPath).replace(/\\/g, '/')}`;

    if (content.includes(oldRelative)) {
        content = content.replace(oldRelative, newRelative);
        fs.writeFileSync(CONSTANTS_FILE, content, 'utf-8');
        console.log(`   📝 Updated constants.ts: ${path.basename(oldPath)} → ${path.basename(newPath)}`);
    }
}

// ─── Start Watcher ───

console.log('');
console.log('┌───────────────────────────────────────┐');
console.log('│  🖼️  Image Auto-Compress Watcher       │');
console.log('│  Watching: ./aseet/**/*                │');
console.log('│  Format:   .jpg .jpeg .png → .webp    │');
console.log('└───────────────────────────────────────┘');
console.log('');

const watcher = chokidar.watch(ASSET_DIR, {
    ignored: /(^|[\/\\])\../, // ignore dot files
    persistent: true,
    ignoreInitial: true,       // don't process existing files on start
    awaitWriteFinish: {
        stabilityThreshold: 1000,
        pollInterval: 200
    }
});

watcher.on('add', (filePath) => compressToWebp(filePath));
watcher.on('change', (filePath) => compressToWebp(filePath));

console.log('Waiting for new images...\n');
