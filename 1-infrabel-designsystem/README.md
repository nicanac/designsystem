Infrabel Design System Setup Guide

The **Infrabel Design System** offers a comprehensive design and component library, ensuring consistency and quality across all Infrabel digital platforms. It includes a base package with fonts, colors, and spacing, which can be used directly in HTML or as the foundation for theming packages like PrimeNG or Bootstrap. Designed to work seamlessly with the PrimeNG and Infrabel-component libraries, it provides both a theme and customizable components. This guide will walk you through setting up the system for your projects.



- [1. Set Up Infrabel Feed](#1-set-up-infrabel-feed)
   * [Windows:](#windows)
   * [Linux/Mac:](#linuxmac)
- [2. Install and Usage](#2-install-and-usage)
   * [1. NPM Install](#1-npm-install)
   * [2. Angular Configuration (`angular.json`)](#2-angular-configuration-angularjson)
   * [3. Usage in Plain HTML](#3-usage-in-plain-html)
- [4. Documentation](#4-documentation)

<!-- TOC end -->

<a name="1-set-up-infrabel-feed"></a>


## 1. Set Up Infrabel Feed

To access and install the Infrabel design system packages, you'll need to set up the Infrabel NPM feed. Follow the instructions for your operating system below:

<a name="windows"></a>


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

<a name="linuxmac"></a>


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

<a name="2-install-and-usage"></a>


## 2. Install and Usage

<a name="1-npm-install"></a>


### 1. NPM Install (Angular)

1. **Install Angular CLI:**

   Ensure you have the latest version of Node.js. Then, install Angular CLI globally:

   ```bash
   npm install -g @angular/cli
   ```

2. **Install Infrabel Packages:**

   Install the Infrabel design system using NPM:

   ```bash
   npm i @infrabel/infrabel-designsystem
   ```

> _Note:_ You might need to change the base href in your project to `"./"`.

<a name="2-angular-configuration-angularjson"></a>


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
  "src/styles.scss"
]
```

<a name="3-usage-in-plain-html"></a>

### 3. Usage in Plain HTML

To use the design system in plain HTML:
1. **Install Infrabel Packages:**

   Install the Infrabel design system using NPM:

   ```bash
   npm i @infrabel/infrabel-designsystem
   ```

> _Note:_ You might need to change the base href in your project to `"./"`.
2. **Include the CSS:**

   Add the following to your HTML file:

   ```html
   <link
     rel="stylesheet"
     href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
   />
   ```

3. **Create HTML Structure:**

   Example:

   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Infrabel Component Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <div class="infrabel-component">
         <p>Welcome to Infrabel</p>
       </div>
     </body>
   </html>
   ```

   Example 1: Button with Styles

   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Button Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <button class="btn btn-primary">Primary Button</button>
       <button class="btn btn-secondary">Secondary Button</button>
     </body>
   </html>
   ``` 
   Example 2: Card with Header and Footer 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Card Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <div class="card">
         <div class="card-header">Card Header</div>
         <div class="card-body">
           <p>
             This is some card content. You can place text, images, or any other
             content here.
           </p>
         </div>
         <div class="card-footer">Card Footer</div>
       </div>
     </body>
   </html>
   ``` 
   Example 3: Typography with Headings and Paragraphs 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Typography Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <h1 class="heading-1">Heading 1</h1>
       <h2 class="heading-2">Heading 2</h2>
       <h3 class="heading-3">Heading 3</h3>
       <p class="text-body">
         This is a paragraph demonstrating the text styles applied from the CSS
         file.
       </p>
     </body>
   </html>
   ``` 
   Example 4: Navigation Bar with Links 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Navbar Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <nav class="navbar">
         <ul class="navbar-list">
           <li>
             <a
               href="#"
               class="navbar-link"
               >Home</a
             >
           </li>
           <li>
             <a
               href="#"
               class="navbar-link"
               >About</a
             >
           </li>
           <li>
             <a
               href="#"
               class="navbar-link"
               >Services</a
             >
           </li>
           <li>
             <a
               href="#"
               class="navbar-link"
               >Contact</a
             >
           </li>
         </ul>
       </nav>
     </body>
   </html>
   ``` 
   Example 5: Form Layout 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Form Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <form class="form">
         <label
           for="name"
           class="form-label"
           >Name:</label
         >
         <input
           type="text"
           id="name"
           class="form-input"
           placeholder="Enter your name"
         />

         <label
           for="email"
           class="form-label"
           >Email:</label
         >
         <input
           type="email"
           id="email"
           class="form-input"
           placeholder="Enter your email"
         />

         <button
           type="submit"
           class="btn btn-submit"
         >
           Submit
         </button>
       </form>
     </body>
   </html>
   ``` 
   Example 6: Responsive Grid Layout 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Grid Layout Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <div class="grid-container">
         <div class="grid-item">Grid Item 1</div>
         <div class="grid-item">Grid Item 2</div>
         <div class="grid-item">Grid Item 3</div>
         <div class="grid-item">Grid Item 4</div>
       </div>
     </body>
   </html>
   ``` 
   Example 7: Modal Dialog 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Modal Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <div class="modal">
         <div class="modal-content">
           <span class="modal-close">&times;</span>
           <h2 class="modal-header">Modal Title</h2>
           <p class="modal-body">
             This is a simple modal example. You can add any content here.
           </p>
           <button class="btn btn-primary">Close</button>
         </div>
       </div>
     </body>
   </html>
   ``` 
   Example 8: Alert Box 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Alert Box Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <div class="alert alert-success">
         <strong>Success!</strong> This is a success alert box.
       </div>

       <div class="alert alert-error">
         <strong>Error!</strong> This is an error alert box.
       </div>
     </body>
   </html>
   ``` 
   Example 9: Tabs Component 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Tabs Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <div class="tabs">
         <div class="tab-header">
           <button class="tab-link active">Tab 1</button>
           <button class="tab-link">Tab 2</button>
           <button class="tab-link">Tab 3</button>
         </div>
         <div class="tab-content">
           <div class="tab-pane active">Content for Tab 1</div>
           <div class="tab-pane">Content for Tab 2</div>
           <div class="tab-pane">Content for Tab 3</div>
         </div>
       </div>
     </body>
   </html>
   ``` 
   Example 10: Accordion Component 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Accordion Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <div class="accordion">
         <div class="accordion-item">
           <div class="accordion-header">Accordion 1</div>
           <div class="accordion-content">
             <p>This is the content for the first accordion section.</p>
           </div>
         </div>
         <div class="accordion-item">
           <div class="accordion-header">Accordion 2</div>
           <div class="accordion-content">
             <p>This is the content for the second accordion section.</p>
           </div>
         </div>
         <div class="accordion-item">
           <div class="accordion-header">Accordion 3</div>
           <div class="accordion-content">
             <p>This is the content for the third accordion section.</p>
           </div>
         </div>
       </div>
     </body>
   </html>
   ``` 
   Example 11: Footer Layout 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Footer Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <footer class="footer">
         <div class="footer-content">
           <div class="footer-section">
             <h3>About Us</h3>
             <p>
               We are a company focused on delivering high-quality products.
             </p>
           </div>
           <div class="footer-section">
             <h3>Quick Links</h3>
             <ul>
               <li><a href="#">Home</a></li>
               <li><a href="#">Services</a></li>
               <li><a href="#">Contact</a></li>
             </ul>
           </div>
           <div class="footer-section">
             <h3>Contact Us</h3>
             <p>Email: support@example.com</p>
           </div>
         </div>
         <div class="footer-bottom">
           &copy; 2024 Example Company. All rights reserved.
         </div>
       </footer>
     </body>
   </html>
   ``` 
   Example 12: Form with Validation 
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1.0"
       />
       <title>Form with Validation Example</title>
       <link
         rel="stylesheet"
         href="node_modules/@infrabel/infrabel-designsystem/styles.min.css"
       />
     </head>
     <body>
       <form
         class="form"
         novalidate
       >
         <label
           for="username"
           class="form-label"
           >Username:</label
         >
         <input
           type="text"
           id="username"
           class="form-input"
           placeholder="Enter your username"
           required
         />

         <label
           for="password"
           class="form-label"
           >Password:</label
         >
         <input
           type="password"
           id="password"
           class="form-input"
           placeholder="Enter your password"
           required
         />

         <div class="form-validation">
           <p class="error-message">Both fields are required.</p>
         </div>

         <button
           type="submit"
           class="btn btn-submit"
         >
           Login
         </button>
       </form>
     </body>
   </html>
   ```
 

4. **Serve the File:**

   Open the HTML file in your browser or serve it locally.

> _Note:_ If using CSS, change `src/styles.scss` to `src/styles.min.css`.

<a name="3-documentation"></a>


## 4. Documentation

For detailed documentation, refer to the following resources:

- [User Guide](https://tst-example.infrabel.be/designsystemng/)
- [Documentation](https://tst-example.infrabel.be/designsystemng/documentation/)
- Quickstart project: [Quickstart](https://dev.azure.com/INFRABEL/8baee5ce-88c1-4401-9529-f74b6c396c1b/_apis/git/repositories/54284148-b13f-4911-88c0-0b0a5a8127d5/Items?path=/.attachments/v18-631f9d71-0dde-413c-b73f-a50b30cf5a03.zip&download=false&resolveLfs=true&%24format=octetStream&api-version=5.0-preview.1&sanitize=true&includeContentMetadata=true&versionDescriptor.version=wikiMaster)
