# Infrabel components angular

This project generates an npm package allowing the user to add Infrabel custom Angular components, and a custom primeng theme (SCSS, CSS) based on the Design system.

Folder src/scss/primeng/theme-base shouldn't be modified. We only work in src/scss/primeng/themes/infrabel-custom-theme.
If any scss or css variable value needs to be adapted, it can only be made in npm package designsystem-v3. If primeng variable names change, the new variable name has to be added in \_variables.scss of the infrabel-custom-theme.

To run: `npm run start`.

To build the npm library package without patch version: `npm run buildForDev`.

To build the npm library package: `npm run buildPackage`.

To publish the npm library package: `npm run publishPackage`.
