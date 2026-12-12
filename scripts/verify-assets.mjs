import fs from 'fs';
import path from 'path';

const projectRoot = process.cwd();
const publicDir = path.join(projectRoot, 'public');
const srcDir = path.join(projectRoot, 'src');

const imageRegex = /["'](\/[^"']+\.(?:png|jpg|jpeg|svg|webp|ico))["']/g;

function scanDir(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.next') {
        scanDir(fullPath, fileList);
      }
    } else if (/\.(tsx?|jsx?|css|mjs)$/.test(file)) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const codeFiles = scanDir(srcDir);
const foundImages = new Map();
const missingImages = [];

for (const filePath of codeFiles) {
  const content = fs.readFileSync(filePath, 'utf8');
  let match;
  while ((match = imageRegex.exec(content)) !== null) {
    const urlPath = match[1];
    if (urlPath.includes('http') || urlPath.startsWith('/api')) continue;
    if (!foundImages.has(urlPath)) {
      foundImages.set(urlPath, []);
    }
    foundImages.get(urlPath).push(path.relative(projectRoot, filePath));
  }
}

console.log(`\n🔍 Verifying ${foundImages.size} unique image paths referenced in src/...`);

let allFound = true;
for (const [url, refs] of foundImages.entries()) {
  const relativePath = decodeURIComponent(url).replace(/^\//, '');
  const localFilePath = path.join(publicDir, relativePath);
  if (!fs.existsSync(localFilePath)) {
    console.error(`❌ MISSING ASSET: ${url}`);
    console.error(`   Referenced in: ${refs.slice(0, 3).join(', ')}${refs.length > 3 ? ` (+${refs.length - 3} more)` : ''}`);
    missingImages.push({ url, refs });
    allFound = false;
  } else {
    console.log(`  ✓ ${url} (${refs.length} reference${refs.length > 1 ? 's' : ''})`);
  }
}

if (allFound) {
  console.log(`\n✅ All ${foundImages.size} static assets verified successfully! No broken links found.\n`);
  process.exit(0);
} else {
  console.error(`\n⚠️  Found ${missingImages.length} missing asset(s).\n`);
  process.exit(1);
}
