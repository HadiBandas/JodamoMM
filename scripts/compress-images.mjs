/**
 * One-Time Bulk Compress
 * ──────────────────────
 * Converts ALL existing .jpg/.jpeg/.png images in ./aseet/ to .webp format.
 * Updates all import paths in constants.ts.
 * Run once:  npm run compress:images
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const ASSET_DIR = path.resolve('aseet');
const CONSTANTS_FILE = path.resolve('constants.ts');
const SUPPORTED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

function getAllImages(dir) {
    let results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results = results.concat(getAllImages(fullPath));
        } else if (SUPPORTED_EXTENSIONS.includes(path.extname(entry.name).toLowerCase())) {
            results.push(fullPath);
        }
    }
    return results;
}

async function main() {
    console.log('\n🖼️  Bulk Image Compression\n');

    const images = getAllImages(ASSET_DIR);
    if (images.length === 0) {
        console.log('✅ No images to compress. All images are already .webp!\n');
        return;
    }

    console.log(`Found ${images.length} image(s) to convert:\n`);

    let totalSaved = 0;

    for (const filePath of images) {
        const ext = path.extname(filePath).toLowerCase();
        const dir = path.dirname(filePath);
        const baseName = path.basename(filePath, ext);
        const webpPath = path.join(dir, `${baseName}.webp`);

        try {
            const inputBuffer = fs.readFileSync(filePath);
            const webpBuffer = await sharp(inputBuffer)
                .webp({ quality: 80, effort: 4 })
                .toBuffer();

            fs.writeFileSync(webpPath, webpBuffer);

            const originalKB = inputBuffer.length / 1024;
            const compressedKB = webpBuffer.length / 1024;
            const savedKB = originalKB - compressedKB;
            totalSaved += savedKB;

            console.log(`  ${path.relative('.', filePath)}`);
            console.log(`    → ${originalKB.toFixed(0)}KB → ${compressedKB.toFixed(0)}KB (saved ${savedKB.toFixed(0)}KB)\n`);

            // Update constants.ts
            if (fs.existsSync(CONSTANTS_FILE)) {
                let content = fs.readFileSync(CONSTANTS_FILE, 'utf-8');
                const oldRel = `./${path.relative('.', filePath).replace(/\\/g, '/')}`;
                const newRel = `./${path.relative('.', webpPath).replace(/\\/g, '/')}`;
                if (content.includes(oldRel)) {
                    content = content.replace(oldRel, newRel);
                    fs.writeFileSync(CONSTANTS_FILE, content, 'utf-8');
                }
            }

            // Remove original
            fs.unlinkSync(filePath);

        } catch (err) {
            console.error(`  ❌ Failed: ${path.relative('.', filePath)} — ${err.message}\n`);
        }
    }

    console.log(`\n✅ Done! Total saved: ${(totalSaved / 1024).toFixed(1)}MB\n`);
}

main();
