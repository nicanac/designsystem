// generateSvgSprite.ts

import { globSync } from 'glob';
import fs from 'fs';
import { HTMLElement, parse } from 'node-html-parser';
import path from 'path';

import { Config as SVGOConfig, optimize } from 'svgo';
const svgoConfig: SVGOConfig = {
  js2svg: {
    indent: 0, // number
    pretty: false, // boolean
  },
  plugins: ['cleanupAttrs'],
};

const svgFiles = globSync('src/assets/images/illustrative-icons-src/*.svg');
const symbols: string[] = [];

svgFiles.forEach((file) => {
  const code = fs.readFileSync(file, 'utf-8');

  const svgElement = parse(code).querySelector('svg') as HTMLElement;
  const symbolElement = parse('<symbol/>').querySelector(
    'symbol',
  ) as HTMLElement;
  const fileName = path.basename(file, '.svg');

  svgElement.childNodes.forEach((child) => {
    // if (child.rawTagName === 'path') {
    //   console.log(child);
    // }
    symbolElement.appendChild(child);
  });

  symbolElement.setAttribute('id', fileName);

  if (svgElement.attributes.viewBox) {
    symbolElement.setAttribute('viewBox', svgElement.attributes.viewBox);
  }

  symbols.push(symbolElement.toString());
});

let svgSprite = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">${symbols.join(
  '',
)}</svg>`;

svgSprite = svgSprite.replace(
  /fill="#02BCF0"/g,
  'style="fill:var(--theme-icon-color-primary)"',
);
svgSprite = svgSprite.replace(
  /fill="#213A53"/g,
  'style="fill:var(--theme-icon-color-secondary)"',
);

svgSprite = optimize(svgSprite, svgoConfig).data;

fs.writeFileSync('./src/assets/images/inf-icons.svg', svgSprite);
