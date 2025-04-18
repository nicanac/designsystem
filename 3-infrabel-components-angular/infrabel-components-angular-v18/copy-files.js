const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, 'projects','infrabel-demo-app','src','app','demo-pages');
const targetDir = path.join(__dirname, 'dist','infrabel-demo-app','browser', 'assets', 'components');

function copyFiles() {
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const filesToCopy = ['.ts', '.html'];
  
  function copyRecursive(srcDir) {
    const entries = fs.readdirSync(srcDir, { withFileTypes: true });
    for (let entry of entries) {
      const srcPath = path.join(srcDir, entry.name);
      const destPath = path.join(targetDir, entry.name);
      if (entry.isDirectory()) {
        copyRecursive(srcPath);
      } else if (filesToCopy.includes(path.extname(entry.name))) {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }

  copyRecursive(sourceDir);
  console.log('Component files copied to assets/components');
}

copyFiles();