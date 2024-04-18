# Quick start

At the root, type `sh run-prime.bat` or `.\run-prime.bat`

## Versions

In this section you could find the info needed to determine which command to use when publishing packages to our infrabel npm feed, to have the right version increases.

### Commands
Create new alpha version
- CLI `npm run buildAlphaPackage`
- CLI `npm run publishAlphaPackage`

Create new release version
- CLI `npm run buildPackage`
- CLI `npm run publishPackage`

### Version increases examples
Currently all version increases are patches, which means only the last number will be updated (see possibilities for more options we can use later).

- Current version: `1.2.3` => `buildAlphaPackage` => `1.2.4-alpha.0`
- Current version: `1.2.4-alpha.0` => `buildAlphaPackage` => `1.2.4-alpha.1`
- Current version: `1.2.4-alpha.1` => `buildPackage` => `1.2.4`
- Current version: `1.2.4` => `buildPackage` => `1.2.5`

#### Possibilities
If we later want to update the functionality of the versioning, here are some examples of the npm version command:

- `npm version premajor --preid=alpha`
    - Current version: `1.2.3` => `2.0.0-alpha.0`
    - Current version: `2.0.0-alpha.0` => `3.0.0-alpha.0` (be carefull it will not result in `2.0.0-alpha.1`)
- `npm version preminor --preid=alpha`
    - Current version: `1.2.3` => `1.3.0-alpha.0`
    - Current version: `1.3.0-alpha.0` => `1.4.0-alpha.0` (be carefull it will not result in `1.3.0-alpha.1`)
- `npm version prepatch --preid=alpha`
    - Current version: `1.2.3` => `1.2.4-alpha.0`
    - Current version: `1.2.4-alpha.0` => `1.2.5-alpha.0` (be carefull it will not result in `1.2.4-alpha.1`)
- `npm version prerelease --preid=alpha`
    - Current version: `1.2.3` => `1.2.4-alpha.0`
    - Current version: `1.2.4-alpha.0` => `1.2.4-alpha.1`
- `npm version prerelease`
    - Current version: `1.2.3` => `1.2.4-0` (be carefull alpha not added automatically)
    - Current version: `1.2.4-alpha.0` => `1.2.4-alpha.1`
- `npm version major`
    - Current version: `1.2.3` => `2.0.0`
    - Current version: `3.0.0-alpha.0` => `3.0.0`
- `npm version minor`
    - Current version: `1.2.3` => `1.3.0`
    - Current version: `1.4.0-alpha.0` => `1.4.0`
- `npm version patch`
    - Current version: `1.2.3` => `1.2.4`
    - Current version: `1.2.5-alpha.0` => `1.2.5`

#### Links used
- https://jasonraimondi.com/posts/use-the-npm-version-command-to-semantically-version-your-node-project/
- https://dev.to/typescripttv/understanding-npm-versioning-3hn4
- https://stackoverflow.com/questions/39206082/npm-version-to-add-alpha-postfix