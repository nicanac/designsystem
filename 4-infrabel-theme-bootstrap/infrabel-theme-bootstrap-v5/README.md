
# Infrabel Bootstrap Library Setup Guide

Infrabel Bootstrap Library is an optimized extension of the Bootstrap framework, with improvements in line with specific design and functionality requirements for Infrabel. It provides reusable, configurable, and harmonized styles and components that speed up the development process while maintaining branding and standards.

It has all that assures faster development, consistency in design, and a seamless user experience that also brings advanced customization options.

- [1. Set Up Infrabel Feed](#1\.-set-up-infrabel-feed)
   * [Windows:](#windows)
   * [Linux/Mac:](#linuxmac)
- [2. Install and Usage](#2\.-install-and-usage)
   * [1. NPM Install](#1\.-npm-install)
   * [2. Angular Configuration (`angular.json`)](#2\.-angular-configuration-(%60angular\.json%60))
   * [3. Usage in Plain HTML](#3\.-usage-in-plain-html)

---

## 1. Set Up Infrabel Feed

To access and install the Infrabel bootstrap packages, you'll need to set up the Infrabel NPM feed. Follow the instructions for your operating system below:


### Windows:

1. **Install `vsts-npm-auth`:**

   ```bash
   npm i -g vsts-npm-auth
   ```

2. **Create a `.npmrc` File:**

   In your project root, create a `.npmrc` file with the following content:

   ```ini
   @infrabel:registry=https://pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL%40Release/npm/registry/
   registry=https://registry.npmjs.org/
   @infrabel:always-auth=true
   ```

3. **Generate Authentication Token:**

   Configure `vsts-npm-auth` using the command:

   ```bash
   vsts-npm-auth -config .npmrc
   ```

   To set up global authentication, run:

   ```bash
   vsts-npm-auth -config .npmrc -TargetConfig %userprofile%/.npmrc
   ```


### Linux/Mac:

For Linux/Mac, `vsts-npm-auth` is not supported. Use the following steps:

1. **Create a `.npmrc` File:**

   ```ini
   @infrabel:registry=https://pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL%40Release/npm/registry/
   always-auth=true
   ```

2. **Base64 Encode the Personal Access Token (PAT):**

   Use this Node.js script to encode your PAT:

   ```bash
   node -e "require('readline').createInterface({input:process.stdin,output:process.stdout,historySize:0}).question('PAT> ',p => { b64=Buffer.from(p.trim()).toString('base64');console.log(b64);process.exit(); })"
   ```

3. **Update `.npmrc`:**

   Insert the encoded token into your `.npmrc` file:

   ```ini
   //pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL/npm/registry/:username=INFRABEL
   //pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL/npm/registry/:_password=[BASE64_ENCODED_PAT]
   //pkgs.dev.azure.com/INFRABEL/_packaging/INFRABEL/npm/registry/:email=npm requires email to be set but doesn't use the value
   ```
## 2. Install and Usage
### 1. NPM Install (Angular)

1. **Install Angular CLI:**

   Ensure you have the latest version of Node.js. Then, install Angular CLI globally:

   ```bash
   npm install -g @angular/cli
   ```

2. **Install Infrabel Packages:**

   Install the Infrabel Bootstrap using NPM:

   ```bash
   npm i @infrabel/infrabel-designsystem
   ```



### 2. Angular Configuration (`angular.json`)

Add the following configurations to your `angular.json`:

- In the "assets" section:

  ```json
  {
    "glob": "**/*",
    "input": "node_modules/@infrabel/infrabel-designsystem/assets/images",
    "output": "assets/images"
  }
  ```

- In the "styles" array, before `"src/styles.scss"`:

  ```json
  "@infrabel/infrabel-designsystem/styles.min.css",
  "@infrabel/infrabel-theme-bootstrap/dist/scss/styles.scss",

  ```

If using SCSS, the final configuration should look like this:

```json
"assets": [
  "src/favicon.ico",
  "src/assets",
  {
    "glob": "**/*",
    "input": "node_modules/@infrabel/infrabel-designsystem/assets/images",
    "output": "assets/images"
  }
],
"styles": [
  "@infrabel/infrabel-designsystem/styles.min.css",
  "@infrabel/infrabel-theme-bootstrap/dist/scss/styles.scss",
  "src/styles.scss"
]

"scripts": [
    "node_modules/jquery/dist/jquery.min.js",
    "node_modules/@infrabel/infrabel-theme-bootstrap/dist/js/main.js"]
```

### 3. Usage in Plain HTML

To use the bootstrap in plain HTML:
1. **Install Infrabel Packages:**

   Install the Infrabel bootstrap using NPM:

   ```bash
   npm i @infrabel/infrabel-theme-bootstrap
   ```

2. **Include the CSS:**

   Add the following to your HTML file:

   ```html
   <link
     rel="stylesheet"
     href="node_modules/@infrabel/infrabel-theme-bootstrap/dist/scss/styles.scss",
   />
    <script src="node_modules/@infrabel/infrabel-theme-bootstrap/dist/js/main.js" crossorigin="anonymous"></script>
   ```
3. **Create HTML Structure:**

   Example:
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Infrabel Bootstrap demo</title>
   <link
     rel="stylesheet"
     href="node_modules/@infrabel/infrabel-theme-bootstrap/dist/scss/styles.scss",
   />
  </head>
  <body>
    <h1>Hello, world!</h1>
    <script src="node_modules/@infrabel/infrabel-theme-bootstrap/dist/js/main.js" crossorigin="anonymous"></script>
  </body>
</html>
```
Action Menu
```html
        <div class="dropdown">
            <button class="btn-icon btn-icon-secondary" aria-label="Toggle menu" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><i class="fas fa-ellipsis-vertical"></i></button>
            <div class="dropdown-menu dropdown-menu--action dropdown-menu--center">
                <div class="dropdown-list">
                    <a class="dropdown-item" href="#">
                        <i class="fa fa-arrow-down-to-bracket"></i>
                        Download PDF
                        <span class="dropdown-item-meta">pdf (10Mb)</span>
                    </a>
                    <div class="dropdown-divider"></div>

                    <div class="dropend">
                        <button class="dropdown-item" aria-label="Toggle menu" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><i class="fa fa-grid-2"></i>Action with submenu</button>
                        <div class="dropdown-menu">
                            <div class="dropdown-list">
                                <a class="dropdown-item" href="#"><i class="fa fa-objects-align-left"></i>Subaction 1</a>
                                <div class="dropdown-divider"></div>
                                <a class="dropdown-item" href="#"><i class="fa fa-objects-align-right"></i>Subaction 2</a>
                                <div class="dropdown-divider"></div>
                                <a class="dropdown-item disabled" href="#"><i class="fa fa-objects-align-top"></i>Subaction disabled</a>
                            </div>
                        </div>
                    </div>
                    
                    <div class="dropdown-divider"></div>
                    <a class="dropdown-item" href="#"><i class="fa fa-pen"></i>Edit</a>
                    <a class="dropdown-item" href="#"><i class="fa fa-paste"></i>Duplicate</a>
                    <div class="dropdown-divider"></div>

                    <div class="dropdown-item-form dropdown-noclose">
                        <div class=" form-check form-switch dropdown-noclose">
                            <div class="form-switch-container">
                                <input class="form-check-input" type="checkbox" id="actionMenuSwitchOption">
                            </div>
                            <label class="form-check-label" for="actionMenuSwitchOption">Activate an option</label>
                        </div>
                    </div>

                    <div class="dropdown-divider"></div>
                    <a class="dropdown-item" href="#"><i class="fa fa-sparkles"></i>More actions</a>
                    <div class="dropdown-divider"></div>
                    <a class="dropdown-item disabled" href="#">Disabled</a>
                </div>
            </div>
        </div>
```
Badge
```html
        <button class="btn-icon btn-icon-text" aria-label="View notifications">
            <i class="far fa-icons"></i>
            <div class="notification-badge">14</div>
        </button>
```
Avatar
```html
        <div class="avatar">
            <img src="dist/assets/images/avatar-picture.png" alt="">
        </div>
        <div class="avatar avatar--l">
            <img src="dist/assets/images/avatar-picture.png" alt="">
        </div>
        <div class="avatar avatar--xl">
            <img src="dist/assets/images/avatar-picture.png" alt="">
        </div>
```

For more examples of Infrabel usage and configurations, check out the [Bootstrap Infrabel Demo Page](https://tst-example.infrabel.be/designsystembs/).  
For more examples and instructions, please visit [Bootstrap Intrudoction](https://getbootstrap.com/docs/5.3/getting-started/introduction/).  
