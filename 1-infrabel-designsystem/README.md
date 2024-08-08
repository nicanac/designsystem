
# Infrabel Angular Project Setup Guide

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

## 3. Install and usage

 This package serves as the base style for the Infrabel-component library and is not intended to be used independently. In other words, it is designed to work in conjunction with the PrimeNG and Infrabel-component libraries.

To use this package, you need to follow the installation instructions provided for the Infrabel-component library. It is important to note that this package alone cannot be used effectively without the other dependencies and configurations provided by the Infrabel-component library.

Make sure to carefully follow the installation steps outlined in the README.md file for the Infrabel-component library to ensure that all the necessary dependencies, including this package, are properly installed and configured.