const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, 'projects', 'infrabel-demo-app', 'src', 'app', 'demo-pages');
let targetDir = process.argv[2];
if (!targetDir) {
  targetDir = path.join(__dirname, 'dist', 'infrabel-demo-app', 'browser', 'assets', 'components');
}
function copyComponentFiles() {
  const filesToCopy = ['.ts', '.html'];

  function copyRecursive(srcDir) {
    const entries = fs.readdirSync(srcDir, { withFileTypes: true });

    for (const entry of entries) {
      const srcPath = path.join(srcDir, entry.name);

      if (entry.isDirectory()) {
        copyRecursive(srcPath);
      } else if (filesToCopy.includes(path.extname(entry.name))) {
        const destPath = path.join(targetDir, entry.name);

        //overwriting
        if (fs.existsSync(destPath)) {
          console.warn(`Overwriting ${entry.name}`);
        }

        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied: ${entry.name}`);
      }
    }
  }

  try {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    copyRecursive(sourceDir);
    console.log('Component files copied!');
  } catch (error) {
    console.error('Something went wrong:', error);
  }
}

copyComponentFiles();