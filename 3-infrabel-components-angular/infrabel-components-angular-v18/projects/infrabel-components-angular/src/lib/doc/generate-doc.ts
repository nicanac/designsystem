// generate-doc.ts
import * as fs from 'fs';
import * as path from 'path';
import * as ts from 'typescript';
import { DocumentationExtractor } from './doc-extractor';

const sourceDir = process.argv[2] || '../';
const outputDir = './documentation';

async function generateDocs() {
  const extractor = new DocumentationExtractor();

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  function getAllTypeScriptFiles(dir: string): string[] {
    const files: string[] = [];

    fs.readdirSync(dir).forEach((file) => {
      const fullPath = path.join(dir, file);
      if (fs.statSync(fullPath).isDirectory()) {
        files.push(...getAllTypeScriptFiles(fullPath));
      } else if (file.endsWith('.ts')) {
        files.push(fullPath);
      }
    });

    return files;
  }
  const files = getAllTypeScriptFiles(sourceDir);

  files.forEach((file) => {
    const sourceFile = ts.createSourceFile(
      file,
      fs.readFileSync(file, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    );

    const docs = extractor.extract(sourceFile);

    docs.forEach((doc) => {
      const filePath = path.join(outputDir, `${doc.name}.json`);
      fs.writeFileSync(filePath, JSON.stringify(doc, null, 2));
      console.log(`Generated documentation for ${doc.name}`);
    });
  });
}

generateDocs().catch(console.error);
