# Infrabel components angular

This project generates an npm package allowing the user to add Infrabel custom Angular components, and a custom primeng theme (SCSS, CSS) based on the Design system.

Folder src/scss/primeng/theme-base shouldn't be modified. We only work in src/scss/primeng/themes/infrabel-custom-theme.
If any scss or css variable value needs to be adapted, it can only be made in npm package designsystem-v3. If primeng variable names change, the new variable name has to be added in \_variables.scss of the infrabel-custom-theme.

To run: `npm run start`.

To build the library package: `npm run buildPackage`.

To publish the library package: `npm run publishPackage`.

To be improved: Currently, 3 "infrabel-[styles]-dev.scss", only used in ng serve and not in package publishing, has been added to avoid being dependant on infrabel-designsystem npm package and directly relying on ../../../1-infrabel-designsystem/src/styles.scss. This is not very clean.

TODO: add primeng modules in demo app to test
