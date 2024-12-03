# Infrabel Angular Project Setup Guide
The Infrabel Angular Component Library is a flexible set of reusable UI components with rich features for consistency and effective delivery in various Angular projects. Built on top of the PrimeNG suite, this library enhances and customizes most of the functionalities in PrimeNG to suit particular project needs by adding features and flexibility in configuration.

This library is designed to work seamlessly, and needs integrations with PrimeNG, making it much easier to develop thanks to this robust ecosystem. Each component is crafted to simplify development, maintain design consistency, and accelerate project delivery. We'll walk through how to set up and use the library in your projects within this guide.

  - [1. Install Angular CLI](#1\.-install-angular-cli)
  - [2. Set Up Infrabel feed](#2\.-set-up-infrabel-feed)
    - [Windows](#windows)
    - [Linux/Mac](#linux/mac)
  - [3. Install the PrimeNG and Infrabel Packages](#3\.-install-the-primeng-and-infrabel-packages)
  - [4. Configure `angular.json`](#4\.-configure-%60angular\.json%60)
    - [Add to assets](#add-to-assets)
    - [Add to styles](#add-to-styles)
  - [5. Additional Setup in `app.component.ts`](#5\.-additional-setup-in-%60app\.component\.ts%60)
  - [6. Example `tsconfig.json` Configuration](#6\.-example-%60tsconfig\.json%60-configuration)
  - [7. Usage](#7\.-usage)
    - [Action Menu](#action-menu)
    - [Carousel](#carousel)


## 1. Install Angular CLI

Ensure you have the latest version of Node.js installed. Then, install the Angular CLI globally:

```bash
npm install -g @angular/cli
```

## 2. Set Up Infrabel feed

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

## 3. Install the PrimeNG and Infrabel Packages

Once authentication is configured, you can proceed with installing the necessary packages. Make sure to install PrimeNg, as it is a dependency for the infrabel-component.

```bash
npm install @infrabel/infrabel-theme-primeng @infrabel/infrabel-components-angular
```

## 4. Configure `angular.json`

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

### Add to "styles":

```json
"styles": [
  "node_modules/@infrabel/infrabel-designsystem/styles.scss",
  "@infrabel/infrabel-theme-primeng/infrabel-common.min.css",
  "@infrabel/infrabel-components-angular/styles.min.css",
  "src/styles.scss"
]
```

(If you use CSS instead of SCSS, replace `src/styles.scss` with `src/styles.css`.)


## 5. Additional Setup in `app.component.ts`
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

## 6. Example `tsconfig.json` Configuration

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
      "primeng/*": ["./node_modules/primeng/*"],
      "@infrabel/*": ["./node_modules/@infrabel/*"]
    },
    "resolveJsonModule": true
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true,
    "paths": {
      "primeng/*": ["./node_modules/primeng/*"],
      "@infrabel/*": ["./node_modules/@infrabel/*"]
    },
    "preserveSymlinks": true
  }
}
```
## 7. Usage
  ### Action Menu
```html
  <div class="section-box --large">
    <p-button
      #btn
      [outlined]="true"
      icon="fas fa-ellipsis-vertical"
      (click)="actionMenu.toggleOverlay($event)"
    />
    <inf-action-menu
      #actionMenu
      [model]="items"
      popup
    >
      <ng-template
        infTemplate="itemSwitch"
        let-item
      >
        <div class="action-menu__switch">
          <p-inputSwitch
            inputId="inputId"
            [infLabelText]="item.label"
            infHasLabelRight
            [(ngModel)]="inputSwitchChecked"
          /></div
      ></ng-template>
    </inf-action-menu>
  </div>
```
```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InfMenuItem, InfTemplateDirective, LabelTextDirective, OverlayDirective, ActionMenuComponent } from '@infrabel/infrabel-components-angular/src/public-api';


@Component({
  selector: 'demo-action-menu',
  standalone: true,
  imports: [
    ActionMenuComponent,
    FormsModule,
    InfTemplateDirective,
    InputSwitchModule,
    Button,
    LabelTextDirective,
    OverlayDirective,
  ],
  templateUrl: './action-menu.component.html',
  styleUrl: './action-menu.component.scss',
})
export class DemoActionMenuComponent {
  inputSwitchChecked: false;
  inputSwitchChecked2: false;
  items!: InfMenuItem[];

  constructor() {
    this.items = [];
    this.items = [
      {
        icon: 'far fa-arrow-down-to-bracket',
        label: 'Download PDF <small>pdf (10Mb)</small>',
        routerLink: '/ddd',
      },
      { separator: true },
      {
        icon: 'far fa-grid-2',
        label: 'Action with submenu',
        items: [
          {
            icon: 'far fa-objects-align-left',
            label: 'Sub action 1',
            routerLink: '/action-menu',
          },
          { separator: true },
          {
            icon: 'far fa-objects-align-right',
            label: 'Sub action 2',
            command: () => {
              console.log('command');
            },
          },
          { separator: true },
          {
            icon: 'far fa-objects-align-top',
            label: 'Sub action disabled',
            disabled: true,
          },
        ],
      },
      { separator: true },
      {
        icon: 'far fa-pen',
        label: 'Edit',
        command: () => {
          console.log('command');
        },
      },
      {
        icon: 'far fa-paste',
        label: 'Duplicate',
        command: () => {
          console.log('command');
        },
      },
      { separator: true },
      {
        label: 'Activate an option',
        inputSwitch: true,
      },
      { separator: true },
      {
        icon: 'far fa-sparkles',
        label: 'More actions',
        command: () => {
          console.log('command');
        },
      },
      { separator: true },
      { label: 'Disabled', disabled: true },
    ];
  }
}


```
### Carousel
```html
    <div style="width: 100%; max-width: 1080px">
      <p-carousel
        infCarousel
        [value]="elements"
        [numVisible]="3"
        [numScroll]="1"
        [circular]="false"
        [responsiveOptions]="[
          {
            breakpoint: '992px',
            numVisible: 2,
            numScroll: 1
          },
          {
            breakpoint: '560px',
            numVisible: 1,
            numScroll: 1
          }
        ]"
      >
        <ng-template pTemplate="header">
          <h2 class="title-h3 mb-0">Title of carousel section</h2>
        </ng-template>
        <ng-template
          let-element
          pTemplate="item"
        >
          <p-card
            [header]="element.header"
            [subheader]="element.subheader"
          >
            <ng-template pTemplate="header">
              @if (isNew) {
                <p-chip label="New"></p-chip>
              }
              <img
                alt="Card"
                class="p-card-img"
                [src]="element.srcImage"
              />

              <div class="p-card-date">
                {{ element.date | date: 'dd-MM-YYYY' }}
              </div>
              @if (tags) {
                <div class="p-tag-container">
                  <div class="p-tag-list">
                    @for (tag of tags; track tag) {
                      <p-tag
                        [value]="tag.label"
                        class="p-highlight"
                      >
                      </p-tag>
                    }
                  </div>
                </div>
              }
            </ng-template>
            <p>{{ element.text }}</p>
            <ng-template pTemplate="footer">
              <p-button
                [label]="element.button1Label"
                [outlined]="true"
                (click)="clickBtn()"
              ></p-button>
              <p-button
                [label]="element.button2Label"
                (click)="clickBtn()"
              ></p-button>
            </ng-template>
          </p-card>
        </ng-template>
      </p-carousel>
    </div>
```
```typescript
import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Carousel, CarouselModule } from 'primeng/carousel';
import { ChipModule } from 'primeng/chip';
import { TagModule } from 'primeng/tag';
import {
  CarouselDirective,
  Tag,
} from '@infrabel/infrabel-components-angular/src/public-api';

export interface Element {
  header?: string;
  subheader?: string;
  srcImage?: string;
  date?: Date;
  text?: string;
  tags?: Tag[];
  button1Label?: string;
  button2Label?: string;
}

@Component({
  selector: 'demo-carousel',
  standalone: true,
  imports: [
    CarouselModule,
    TagModule,
    Button,
    CardModule,
    ChipModule,
    DatePipe,
    CarouselDirective,
  ],
  providers: [Carousel],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss',
})
export class CarouselComponent {
  responsiveOptions: any[] | undefined = [
    {
      breakpoint: '1199px',
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: '991px',
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: '767px',
      numVisible: 3,
      numScroll: 1,
    },
  ];
  isNew = true;
  date = new Date();
  tags: Tag[] = [
    {
      label: 'Link',
      url: 'https://google.com',
      icon: 'fa fa-check',
    },
    {
      label: 'RouterLink',
      routerLink: '/tag',
    },
    {
      label: 'Button',
    },
  ];
  elements: Element[] = this.getElements();

  constructor() {}

  public clickBtn() {
    console.log('click');
  }

  public getElements(): Element[] {
    const elem = {
      header: 'Title section',
      subheader: 'Secondary text',
      srcImage: 'assets/images/infrabel-worker.jpg',
      date: new Date(),
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna. sed do eiusmoet dolore magna.',
      tags: this.tags,
      button1Label: 'Action 1',
      button2Label: 'Action 2',
    };

    const elements = [];

    for (let index = 0; index < 10; index++) {
      elements.push({
        ...elem,
        header: elem.header + (index + 1),
        subheader: elem.subheader + (index + 1),
      });
    }
    return elements;
  }
}
```
For more examples of Infrabel usage and configurations, check out the [PrimeNG Infrabel Demo Page](https://tst-example.infrabel.be/designsystemng/).
