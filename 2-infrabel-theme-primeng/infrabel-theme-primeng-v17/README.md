# Infrabel Primeng Package Setup Guide
The Custom PrimeNG Library is a special extension of the popular PrimeNG suite for Angular, targeting project-based library development to meet specific design and functionality requirements of Infrabel. It provides a strong collection of reusable, configurable, and optimized UI components that streamline application development, ensure design consistency, and align with the company's branding and standards.
The Custom PrimeNG Library allows for quicker, more efficient development, combining advanced features with adherence to unique guidelines set forth by Infrabel, thus maintaining high-quality user experiences.

   * [1. Install Angular CLI](#1\.-install-angular-cli)
   * [2. Set Up Infrabel feed](#2\.-set-up-infrabel-feed)
      + [Windows:](#windows)
      + [Linux/Mac:](#linuxmac)
   * [3. Install the PrimeNG package](#3\.-install-the-primeng-package)
   * [4. Configure `angular.json`](#4\.-configure-%60angular\.json%60)
      + [Add to "assets":](#add-to-assets)
      + [Add to "styles":](#add-to-styles)
   * [5. Usage](#5.-usage)
   * [6. Example `tsconfig.json` Configuration](#6\.-example-%60tsconfig\.json%60-configuration)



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


## 3. Install the PrimeNG package

With the authentication set up, you can now install the required packages:

```bash
npm install @infrabel/infrabel-theme-primeng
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
  "node_modules/primeng/resources/primeng.min.css",
  "node_modules/@infrabel/infrabel-theme-primeng/infrabel-common.min.css",
  "src/styles.scss"
]
```

(If you use CSS instead of SCSS, replace `src/styles.scss` with `src/styles.css`.)


## 5. Usage
Each component can be imported individually so that you only bundle what you use. Import path is available in the documentation of the corresponding component.

```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { Button } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import {
  LabelTextDirective,
  OverlayDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';


/**
 * Interface representing a list element with a name, code, and optional disabled property.
 */
interface ListElement {
  name: string;
  code: string;
  disabled?: boolean;
}

/**
 * AccordionComponent is a component that demonstrates the usage of PrimeNG's Accordion module.
 * It includes a checkbox, dropdown, and a list of cities.
 */
@Component({
  selector: 'demo-accordion',
  standalone: true,
  imports: [
    FormsModule,
    DemoPageTitleComponent,
    AccordionModule,
    ChipModule,
    Button,
    LabelTextDirective,
    InputTextModule,
    OverlayDirective,
    DropdownModule,
    CheckboxModule,
  ],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
})
export class AccordionComponent {
  simpleCheckbox = true;

  /**
   * List of cities to populate the dropdown.
   */
  cities: ListElement[];

  /**
   * Selected city from the dropdown.
   */
  selectedCity1: ListElement;

  constructor() {
    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];
  }
}
```
```html
<section class="demo-section">
  <h2 class="section-title">Content Blocks</h2>
  <demo-page-title subtitle></demo-page-title>
  <div class="section-box --transparent">
    <p-accordion>
      @for (e of [].constructor(3); track e) {
        <p-accordionTab header="Title 1">
          <ng-template pTemplate="header">
            <p-chip label="In progress"></p-chip>
          </ng-template>
          <p>
            If you need to put anything else than text or form-field in this
            opened accordion, you need to detach this component. You will be
            able to slide in any component. Make sure to make them fill the
            width of the container.
          </p>
          <div class="input-wrapper">
            <input
              type="text"
              pInputText
              inputId="input5"
              infLabelText="Label"
              placeholder="Placeholder"
            />
          </div>
          <div class="input-wrapper">
            <label for="host2">Label</label>
            <p-dropdown
              #host2
              [infOverlay]="host2"
              [options]="cities"
              [(ngModel)]="cities[1]"
              optionLabel="name"
            ></p-dropdown>
          </div>
          <div class="flex mt-3 gap-2 justify-content-end">
            <p-button label="Next"></p-button>
          </div>
        </p-accordionTab>
      }
    </p-accordion>
  </div>

  <!-- Borderless version -->
  <div class="section-box px-0">
    <p-accordion styleClass="p-accordion--flush">
      @for (e of [].constructor(3); track e) {
        <p-accordionTab header="Title 1">
          <ng-template pTemplate="header">
            <p-chip label="In progress"></p-chip>
          </ng-template>
          <p>
            If you need to put anything else than text or form-field in this
            opened accordion, you need to detach this component. You will be
            able to slide in any component. Make sure to make them fill the
            width of the container.
          </p>
          <div class="input-wrapper">
            <input
              type="text"
              pInputText
              inputId="input5"
              infLabelText="Label"
              placeholder="Placeholder"
            />
          </div>
          <div class="input-wrapper">
            <label for="host2">Label</label>
            <p-dropdown
              #host2
              [infOverlay]="host2"
              [options]="cities"
              [(ngModel)]="cities[1]"
              optionLabel="name"
            ></p-dropdown>
          </div>

          <div class="flex mt-3 gap-2 justify-content-end">
            <p-button label="Next"></p-button>
          </div>
        </p-accordionTab>
      }
    </p-accordion>
  </div>

  <!-- Disabled -->
  <div class="section-box --transparent">
    <p-accordion>
      <p-accordionTab
        header="Title 1"
        [disabled]="true"
      >
        <ng-template pTemplate="header">
          <p-chip label="In progress"></p-chip>
        </ng-template>
        <p>
          If you need to put anything else than text or form-field in this
          opened accordion, you need to detach this component. You will be able
          to slide in any component. Make sure to make them fill the width of
          the container.
        </p>
        <div class="input-wrapper">
          <input
            type="text"
            pInputText
            inputId="input5"
            infLabelText="Label"
            placeholder="Placeholder"
          />
        </div>
        <div class="input-wrapper">
          <label for="host2">Label</label>
          <p-dropdown
            #host2
            [infOverlay]="host2"
            [options]="cities"
            [(ngModel)]="cities[1]"
            optionLabel="name"
          ></p-dropdown>
        </div>

        <div class="flex mt-3 gap-2 justify-content-end">
          <p-button label="Next"></p-button>
        </div>
      </p-accordionTab>
    </p-accordion>
  </div>

  <!-- Disabled - Borderless version-->
  <div class="section-box px-0">
    <p-accordion styleClass="p-accordion--flush">
      <p-accordionTab
        header="Title 1"
        [disabled]="true"
      >
        <ng-template pTemplate="header">
          <p-chip label="In progress"></p-chip>
        </ng-template>
        <p>
          If you need to put anything else than text or form-field in this
          opened accordion, you need to detach this component. You will be able
          to slide in any component. Make sure to make them fill the width of
          the container.
        </p>
        <div class="input-wrapper">
          <input
            type="text"
            pInputText
            inputId="input5"
            infLabelText="Label"
            placeholder="Placeholder"
          />
        </div>
        <div class="input-wrapper">
          <label for="host2">Label</label>
          <p-dropdown
            #host2
            [infOverlay]="host2"
            [options]="cities"
            [(ngModel)]="cities[1]"
            optionLabel="name"
          ></p-dropdown>
        </div>

        <div class="flex mt-3 gap-2 justify-content-end">
          <p-button label="Next"></p-button>
        </div>
      </p-accordionTab>
    </p-accordion>
  </div>

  <!-- 2 Levels -->
  <h3 class="section-title --subtitle">Accordion - 2 levels</h3>
  <div class="section-box --transparent">
    <p-accordion>
      <p-accordionTab
        header="Title 1"
        [selected]="true"
      >
        <ng-template pTemplate="header">
          <p-chip label="In progress"></p-chip>
        </ng-template>
        <p>
          If you need to put anything else than text or form-field in this
          opened accordion, you need to detach this component. You will be able
          to slide in any component. Make sure to make them fill the width of
          the container.
        </p>

        <p-accordion styleClass="p-accordion--level2">
          @for (e of [].constructor(2); track e) {
            <p-accordionTab header="Title 2">
              <ng-template pTemplate="header">
                <p-chip label="In progress"></p-chip>
              </ng-template>
              <p>
                If you need to put anything else than text or form-field in this
                opened accordion, you need to detach this component. You will be
                able to slide in any component. Make sure to make them fill the
                width of the container.
              </p>
              <div class="input-wrapper">
                <input
                  type="text"
                  pInputText
                  inputId="input5"
                  infLabelText="Label"
                  placeholder="Placeholder"
                />
              </div>
              <div class="input-wrapper">
                <label for="host2">Label</label>
                <p-dropdown
                  #host2
                  [infOverlay]="host2"
                  [options]="cities"
                  [(ngModel)]="cities[1]"
                  optionLabel="name"
                ></p-dropdown>
              </div>
              <div class="flex mt-3 gap-2 justify-content-end">
                <p-button label="Next"></p-button>
              </div>
            </p-accordionTab>
          }
        </p-accordion>
      </p-accordionTab>
    </p-accordion>
  </div>

  <!-- 2 Levels Borderless version -->
  <div class="section-box px-0">
    <p-accordion styleClass="p-accordion--flush">
      <p-accordionTab
        header="Title 1"
        [selected]="true"
      >
        <ng-template pTemplate="header">
          <p-chip label="In progress"></p-chip>
        </ng-template>
        <p>
          If you need to put anything else than text or form-field in this
          opened accordion, you need to detach this component. You will be able
          to slide in any component. Make sure to make them fill the width of
          the container.
        </p>

        <p-accordion styleClass="p-accordion--level2">
          @for (e of [].constructor(2); track e) {
            <p-accordionTab header="Title 2">
              <ng-template pTemplate="header">
                <p-chip label="In progress"></p-chip>
              </ng-template>
              <p>
                If you need to put anything else than text or form-field in this
                opened accordion, you need to detach this component. You will be
                able to slide in any component. Make sure to make them fill the
                width of the container.
              </p>
              <div class="input-wrapper">
                <input
                  type="text"
                  pInputText
                  inputId="input5"
                  infLabelText="Label"
                  placeholder="Placeholder"
                />
              </div>
              <div class="input-wrapper">
                <label for="host2">Label</label>
                <p-dropdown
                  #host2
                  [infOverlay]="host2"
                  [options]="cities"
                  [(ngModel)]="cities[1]"
                  optionLabel="name"
                ></p-dropdown>
              </div>
              <div class="flex mt-3 gap-2 justify-content-end">
                <p-button label="Next"></p-button>
              </div>
            </p-accordionTab>
          }
        </p-accordion>
      </p-accordionTab>
    </p-accordion>
  </div>

  <!-- 3 Levels -->
  <h3 class="section-title --subtitle">Accordion - 3 levels</h3>
  <div class="section-box --transparent">
    <p-accordion>
      <p-accordionTab
        header="Title 1"
        [selected]="true"
      >
        <ng-template pTemplate="header">
          <p-chip label="In progress"></p-chip>
        </ng-template>
        <p>
          If you need to put anything else than text or form-field in this
          opened accordion, you need to detach this component. You will be able
          to slide in any component. Make sure to make them fill the width of
          the container.
        </p>

        <p-accordion styleClass="p-accordion--level2">
          @for (e of [].constructor(2); track e) {
            <p-accordionTab header="Title 2">
              <ng-template pTemplate="header">
                <p-chip label="In progress"></p-chip>
              </ng-template>
              <p>
                If you need to put anything else than text or form-field in this
                opened accordion, you need to detach this component. You will be
                able to slide in any component. Make sure to make them fill the
                width of the container.
              </p>

              <p-accordion styleClass="p-accordion--level3">
                @for (e of [].constructor(2); track e) {
                  <p-accordionTab header="Title 3">
                    <ng-template pTemplate="header">
                      <p-chip label="In progress"></p-chip>
                    </ng-template>
                    <p>
                      If you need to put anything else than text or form-field
                      in this opened accordion, you need to detach this
                      component. You will be able to slide in any component.
                      Make sure to make them fill the width of the container.
                    </p>
                    <div class="p-accordion-footer">
                      <p-checkbox
                        [binary]="true"
                        label="La catégorie est correctement complétée"
                      ></p-checkbox>
                    </div>
                  </p-accordionTab>
                }
              </p-accordion>
            </p-accordionTab>
          }
        </p-accordion>
      </p-accordionTab>
    </p-accordion>
  </div>

  <!-- 3 levels Borderless version -->
  <div class="section-box px-0">
    <p-accordion styleClass="p-accordion--flush">
      <p-accordionTab
        header="Title 1"
        [selected]="true"
      >
        <ng-template pTemplate="header">
          <p-chip label="In progress"></p-chip>
        </ng-template>
        <p>
          If you need to put anything else than text or form-field in this
          opened accordion, you need to detach this component. You will be able
          to slide in any component. Make sure to make them fill the width of
          the container.
        </p>

        <p-accordion styleClass="p-accordion--level2">
          @for (e of [].constructor(2); track e) {
            <p-accordionTab header="Title 2">
              <ng-template pTemplate="header">
                <p-chip label="In progress"></p-chip>
              </ng-template>
              <p>
                If you need to put anything else than text or form-field in this
                opened accordion, you need to detach this component. You will be
                able to slide in any component. Make sure to make them fill the
                width of the container.
              </p>

              <p-accordion styleClass="p-accordion--level3">
                @for (s of [].constructor(2); track s) {
                  <p-accordionTab header="Title 3">
                    <ng-template pTemplate="header">
                      <p-chip label="In progress"></p-chip>
                    </ng-template>
                    <p>
                      If you need to put anything else than text or form-field
                      in this opened accordion, you need to detach this
                      component. You will be able to slide in any component.
                      Make sure to make them fill the width of the container.
                    </p>
                    <div class="p-accordion-footer">
                      <p-checkbox
                        [binary]="true"
                        label="La catégorie est correctement complétée"
                      ></p-checkbox>
                    </div>
                  </p-accordionTab>
                }
              </p-accordion>
            </p-accordionTab>
          }
        </p-accordion>
      </p-accordionTab>
    </p-accordion>
  </div>
</section>


```
For more examples and instructions, please visit [PrimeNG Installation](https://primeng.org/installation).  
For more examples of Infrabel usage and configurations, check out the [PrimeNG Infrabel Demo Page](https://tst-example.infrabel.be/designsystemng/).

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
