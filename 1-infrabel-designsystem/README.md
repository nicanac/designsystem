<!-- TOC start (generated with https://github.com/derlin/bitdowntoc) -->

- [Infrabel Design System Setup Guide](#infrabel-design-system-setup-guide)
   * [1. Set Up Infrabel feed](#1-set-up-infrabel-feed)
      + [Windows:](#windows)
      + [Linux/Mac:](#linuxmac)
   * [2. Install and Usage](#2-install-and-usage)
      + [1. NPM install](#1-npm-install)
      + [2. in angular.json](#2-in-angularjson)
      + [2. Usage in Plain HTML](#2-usage-in-plain-html)

<!-- TOC end -->


<!-- TOC --><a name="infrabel-design-system-setup-guide"></a>
# Infrabel Design System Setup Guide

<!-- TOC --><a name="1-set-up-infrabel-feed"></a>
## 1. Set Up Infrabel feed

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




<!-- TOC --><a name="2-install-and-usage"></a>
## 2. Install and Usage
<!-- TOC --><a name="1-npm-install"></a>
### 1. NPM install
1. Install Angular CLI

Ensure you have the latest version of Node.js installed. Then, install the Angular CLI globally:

```bash
npm install -g @angular/cli
```

2. Install the packages:  `npm i @infrabel/infrabel-designsystem`

- infrabel-theme-primeng: This package contains the customized PrimeNG theme.
- infrabel-components-angular: This package contains the customized components.


_Notice:_ you might have to change the base href to `"./"`
<!-- TOC --><a name="2-in-angularjson"></a>
### 2. in angular.json

- In both "assets", add:
```
{
  "glob": "**/*",
  "input": "node_modules/@infrabel/infrabel-designsystem/assets/images",
  "output": "assets/images"
},
```
First is for some css, second is for translations
	
- Add in both "styles" array before _**"src/styles.scss"**_:  
            
```
  "@infrabel/infrabel-designsystem/styles.css",
```

If you decided to use scss in your project, the result should be:
       v
```
"assets": [
  "src/favicon.ico",
  "src/assets",
  {
    "glob": "**/*",
    "input": "node_modules/@infrabel/infrabel-designsystem/assets/images",
    "output": "assets/images"
  },
],
"styles": [
  "@infrabel/infrabel-designsystem/styles.css",
  "src/styles.scss"
]
```
<!-- TOC --><a name="2-usage-in-plain-html"></a>
### 2. Usage in Plain HTML

If you need to use the styles provided by this package in a plain HTML file, follow these steps:

1. **Include the CSS:**

   In your HTML file, you can include the compiled CSS from this package (usually found in your project's `node_modules` directory after installation):

   ```html
   <link rel="stylesheet" href="node_modules/@infrabel/infrabel-designsystem/styles.css">
   ```

2. **Use the HTML Structure:**

   Use the appropriate HTML structure required by the Infrabel-component library. Here's a basic example:

   ```html
   <!DOCTYPE html>
   <html lang="en">
   <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>Infrabel Component Example</title>
       <link rel="stylesheet" href="node_modules/@infrabel/infrabel-designsystem/styles.css">
   </head>
   <body>
       <div class="infrabel-component">
           <!-- Your component structure goes here -->
           <p>Welcome to Infrabel</p>
       </div>
   </body>
   </html>
   ```

3. **Serve the HTML File:**

   You can serve this HTML file using a local server or open it directly in a browser to see the styles applied.

This approach allows you to use the styles from the Infrabel-component library in a plain HTML context without needing the full Angular setup.
(If you decided to use css, just change src/styles.scss to src/styles.css).

This package serves as the base style for the Infrabel-component library and is not intended to be used independently. In other words, it is designed to work in conjunction with the PrimeNG and Infrabel-component libraries.

To use this package, you need to follow the installation instructions provided for the Infrabel-component library. It is important to note that this package alone cannot be used effectively without the other dependencies and configurations provided by the Infrabel-component library.

Make sure to carefully follow the installation steps outlined in the README.md file for the Infrabel-component library to ensure that all the necessary dependencies, including this package, are properly installed and configured.