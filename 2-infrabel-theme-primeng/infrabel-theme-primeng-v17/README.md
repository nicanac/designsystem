# ThemePrimeng

This project generates an npm package allowing the user to add a custom primeng theme (SCSS, CSS) based on the 2024 Design system. Common Fonts, icons and (S)CSS variables are added from the reusable npm package designsystem-v3, which contains the base variables and assets for any Infrabel theme.

Folder src/scss/primeng/theme-base shouldn't be modified. We only work in src/scss/primeng/themes/infrabel-custom-theme.
If any scss or css variable value needs to be adapted, it can only be made in npm package designsystem-v3. If primeng variable names change, the new variable name has to be added in \_variables.scss of the infrabel-custom-theme.

This part should be tested in the demo app, no need to use `npm run start` here.

To build the package: `npm run buildPackage`.

To publish the package: `npm run publishPackage`.

To be improved: Currently, 3 "infrabel-[styles]-dev.scss", only used in ng serve and not in package publishing, have been added to avoid being dependant on infrabel-designsystem npm package and directly relying on ../../../1-infrabel-designsystem/dist/styles.scss. This is not very clean.

TODO: add primeng modules to test
