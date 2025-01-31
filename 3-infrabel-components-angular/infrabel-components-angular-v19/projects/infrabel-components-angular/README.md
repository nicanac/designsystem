<!-- TOC start (generated with https://github.com/derlin/bitdowntoc) -->

- [Infrabel Angular Project Setup Guide](#infrabel-angular-project-setup-guide)
   * [1. Install Angular CLI](#1-install-angular-cli)
   * [2. Set Up Infrabel feed](#2-set-up-infrabel-feed)
      + [Windows:](#windows)
      + [Linux/Mac:](#linuxmac)
   * [3. Install the PrimeNG and Infrabel Packages](#3-install-the-primeng-and-infrabel-packages)
   * [4. Configure `angular.json`](#4-configure-angularjson)
      + [Add to "assets":](#add-to-assets)
      + [Add to "styles":](#add-to-styles)
   * [5. Translation Management](#5-translation-management)
      + [In `app.config.ts`, add:](#in-appconfigts-add)
   * [6. Additional Setup in `app.component.ts`](#6-additional-setup-in-appcomponentts)
   * [7. Example `tsconfig.json` Configuration](#7-example-tsconfigjson-configuration)

<!-- TOC end -->


<!-- TOC --><a name="infrabel-angular-project-setup-guide"></a>
# Infrabel Angular Project Setup Guide

<!-- TOC --><a name="1-install-angular-cli"></a>
## 1. Install Angular CLI

Ensure you have the latest version of Node.js installed. Then, install the Angular CLI globally:

```bash
npm install -g @angular/cli
```

<!-- TOC --><a name="2-set-up-infrabel-feed"></a>
## 2. Set Up Infrabel feed

<!-- TOC --><a name="windows"></a>
### Windows:

1. **Install `vsts-npm-auth`:**

   ```bash
   npm i -g vsts-npm-auth
   ```

2. **Create a `.npmrc` File:**

   In your project root, create a `.npmrc` file and add the following lines:

   ```ini
   @infrabel:registry=https://pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL%40Release/npm/registry/
   registry=https://registry.npmjs.org/
   @infrabel:always-auth=true
   ```

3. **Generate Authentication Token:**

   Run the following command to configure `vsts-npm-auth`:

   ```bash
   vsts-npm-auth -config .npmrc
   ```

   If you want to set up global authentication, specify the target config:

   ```bash
   vsts-npm-auth -config .npmrc -TargetConfig %userprofile%/.npmrc
   ```

<!-- TOC --><a name="linuxmac"></a>
### Linux/Mac:

`vsts-npm-auth` is not supported. Instead, generate a Personal Access Token (PAT) with appropriate scopes. Use the following steps to encode it and set up your `.npmrc`:

1. **Create a `.npmrc` File:**

   ```ini
   @infrabel:registry=https://pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL%40Release/npm/registry/
   always-auth=true
   ```

2. **Base64 Encode the PAT:**

   Use the following Node.js script to encode your PAT:

   ```bash
   node -e "require('readline').createInterface({input:process.stdin,output:process.stdout,historySize:0}).question('PAT> ',p => { b64=Buffer.from(p.trim()).toString('base64');console.log(b64);process.exit(); })"
   ```

   Insert the encoded token in the `.npmrc` file:

   ```ini
   //pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL/npm/registry/:username=INFRABEL
   //pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL/npm/registry/:_password=[BASE64_ENCODED_PERSONAL_ACCESS_TOKEN]
   //pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL/npm/registry/:email=npm requires email to be set but doesn't use the value
   ```

<!-- TOC --><a name="3-install-the-primeng-and-infrabel-packages"></a>
## 3. Install the PrimeNG and Infrabel Packages

Once authentication is configured, you can proceed with installing the necessary packages. Make sure to install PrimeNg, as it is a dependency for the infrabel-component.

```bash
npm install @infrabel/infrabel-theme-primeng @infrabel/infrabel-components-angular
```

<!-- TOC --><a name="4-configure-angularjson"></a>
## 4. Configure `angular.json`

<!-- TOC --><a name="add-to-assets"></a>
### Add to "assets":

```json
"assets": [
  "src/favicon.ico",
  "src/assets",
  {
    "glob": "**/*",
    "input": "node_modules/@infrabel/infrabel-designsystem/assets/images",
    "output": "assets/images"
  },
  {
    "glob": "**/*",
    "input": "node_modules/@infrabel/infrabel-components-angular/assets/",
    "output": "assets/"
  },
  {
    "glob": "**/*.css",
    "input": "node_modules/@infrabel/infrabel-theme-primeng/",
    "output": "css/"
  }
]
```

<!-- TOC --><a name="add-to-styles"></a>
### Add to "styles":

```json
"styles": [
  "@infrabel/infrabel-theme-primeng/infrabel-common.min.css",
  "@infrabel/infrabel-components-angular/styles.min.css",
  "src/styles.scss"
]
```

(If you use CSS instead of SCSS, replace `src/styles.scss` with `src/styles.css`.)

<!-- TOC --><a name="5-translation-management"></a>
## 5. Translation Management

<!-- TOC --><a name="in-appconfigts-add"></a>
### In `app.config.ts`, add:

```typescript
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, inject, Injectable, isDevMode } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideTransloco, Translation, TranslocoLoader } from '@jsverse/transloco';
import { forkJoin, map, Observable } from 'rxjs';
import { routes } from './app.routes';

declare const VERSION: string;

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private http = inject(HttpClient);

  getTranslation(lang: string) {
    const path = './assets/i18n';

    const suffix = typeof VERSION !== 'undefined' ? `.json?v=${VERSION}` : '.json';
    const translations = [
      `./assets/i18n-ds3/${lang}${suffix}`,
      `${path}/app/${lang}${suffix}`,
    ];
    const httpArray: Observable<Translation>[] = [];
    translations.forEach((t) => {
      httpArray.push(this.http.get<Translation>(t));
    });
    let combined = {};

    return forkJoin(httpArray).pipe(
      map((translation) => {
        translation.forEach((t) => {
          combined = { ...combined, ...t };
        });
        return combined;
      }),
    );
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(),
    provideTransloco({
      config: {
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
        missingHandler: {
          allowEmpty: true,
          logMissingKey: false,
        },
      },
      loader: TranslocoHttpLoader,
    }),
  ],
};
```

<!-- TOC --><a name="6-additional-setup-in-appcomponentts"></a>
## 6. Additional Setup in `app.component.ts`
In order to have the correct styles on focused inputs, add the following into app.component.ts (implemented in a separate project quickstart): [QuickStart](https://dev.azure.com/INFRABEL/8baee5ce-88c1-4401-9529-f74b6c396c1b/_apis/git/repositories/54284148-b13f-4911-88c0-0b0a5a8127d5/Items?path=/.attachments/v18-631f9d71-0dde-413c-b73f-a50b30cf5a03.zip&download=false&resolveLfs=true&%24format=octetStream&api-version=5.0-preview.1&sanitize=true&includeContentMetadata=true&versionDescriptor.version=wikiMaster)   
To ensure the correct styles for focused inputs, add the following in `app.component.ts`:

```typescript
import { Component, Inject, Renderer2 } from '@angular/core';
import { InfUtils } from '@infrabel/infrabel-components-angular';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2
  ) {
    InfUtils.handleInputFocus(this.document, this.renderer);
  }
}
```

<!-- TOC --><a name="7-example-tsconfigjson-configuration"></a>
## 7. Example `tsconfig.json` Configuration

```json
{
  "compileOnSave": false,
  "preserveWhitespaces": false,
  "compilerOptions": {
    "rootDir": "./src",
    "baseUrl": "./",
    "outDir": "./dist/out-tsc",
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "sourceMap": true,
    "declaration": false,
    "experimentalDecorators": true,
    "moduleResolution": "node",
    "importHelpers": true,
    "target": "ES2022",
    "module": "ES2022",
    "useDefineForClassFields": false,
    "lib": ["ES2022", "dom"],
    "strictPropertyInitialization": false,
    "strictNullChecks": false,
    "strictFunctionTypes": false,
    "paths": {
      "primeng/*": ["./node_modules/primeng/*"]
    },
    "resolveJsonModule": true
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true,
    "paths": {
      "primeng/*": ["./node_modules/primeng/*"]
    },
    "preserveSymlinks": true
  }
}
```