# Changelog

All notable changes to this project will be documented in this file.
## [18.0.4] - 2024-09-09
### Features
- **nav tabs**: JS + style sharing with mixins (0ebebd61)
- **readme**: Readme and changelog files (1a3bbe5d)
- **icons**: Add few icons for Icarus & TrafficInfo (7f994835)
- **modal**: Vanilla + modal ng updates (221e4ff4)
- **error pages**: Change button to link (accessibility) #119261 (3336a928)
- **input wrapper**: Make it work with radio & checkbox (9da731b2)
- **toaster**: Breaking change: Add possibility to remove messages one by one or all #118704 (77a5c989)
- **input wrapper**: Make it work with calendar and dropdown #117942 (7bbaf4af)
- **label text**: Prevent label duplication #118310 (7bbaf4af)

### Fixes
- **language switch**: Selected language undefined #119260 (98bc111a)

### CI
- Divider (2b916d4e)
- Scrollbar demo-page (1ddbe79f)
- Illustrative icons, icons, appname (79d6216a)

### Styles
- Clear all buttons style (459e6392)
- Table new variations (87b3ffeb)

## [18.0.2] - 2024-08-13
### Features
- **Input Wrapper**: Made it compatible with calendar and dropdown components (#117942).
- **Label Text**: Prevented label duplication (#118310).

### Fixes
- **Readme**: Minor fixes to `readme.md`.
- **Inf Table Action**: Resolved issues with table actions (#117961).

## [18.0.1] - 2024-08-08
### Features
- **Phone Input**: Added the ability to have a custom name in the descriptions of the phone input component (#118006).

### Fixes
- **Calendar**: Added `ElementRef` to the calendar component (#117940).
- **Calendar**: Fixed missing input id in the calendar (#117940).

## [18.0.0] - 2024-08-01
### Features
- **Input Wrapper**: Added `ElementRef` support (#117942).
- **Toastr**: Added translation support and a link label option (#117495).

### Fixes
- **Input Wrapper**: Removed `take(1)` to prevent issues with dirty value resets (#117486).
- **Language Switch**: Ensured that the language change emitter is triggered only once (#117310).
- **Theme Switch**: Harmonized the theme update process between multiple switches on the same page (#116847).

## [17.0.12] - 2024-07-25
### Features
- **Quick Start**: Created quick start projects (#102076).
- **NG**: Updated to NG18 and all packages to the latest versions. Performed linting.

### Fixes
- **Phone Input**: Fixed missing phone input on the demo app (#116254).
- **Search Global**: Updated table filter behavior to be consistent with other filters (#116261).
- **Table Filters**: Fixed multiselect filter issues where unchecking would result in no results (#116258).

## [17.0.11] - 2024-07-24
### Documentation
- **Breadcrumb Component**: Added documentation (#115249).
- **Table Filters**: Improved documentation for table header filters and bulk actions.
- **Tag-set & Toaster**: Added documentation for these components.

## [17.0.10] - 2024-07-19
### Features
- **Bulk Actions**: Implemented bulk actions for tables (#96810).
- **Input Wrapper**: Introduced a complex form template and converted input-wrapper & labelDirective to signals (#109785).
- **Translations**: Migrated to Transloco for translation management (#113709).

### Fixes
- **Calendar**: Fixed issues with empty selection when clicking outside (#115126).
- **Sidebar**: Minor fixes to sidebar functionality.

## [17.0.9] - 2024-07-18
### Documentation
- **Component Documentation**: Added and improved documentation for various components including side menu, carousel directive, table filters, and more.
- **Release Notes**: Packaged versions 3.0.11-alpha.4, 17.0.12-alpha.7, and 17.0.11-alpha.7 for release.

### CI/CD
- **CI Improvements**: Made several improvements to the demo page and navigation styles.


## [3.0.11-alpha.4 - 17.0.12-alpha.7] - 2024-07-18

### Features
- **Bulk Actions**
  - Implemented bulk actions for tables (#96810) [HJAK - 6/27/2024]
  - Added tristate checkbox on bulk table actions (#105889) [Catherine Arnould - 7/2/2024]
  - Adjusted bulk actions after rebasing on develop [HJAK - 7/2/2024]

- **Input**
  - Created complex form template and converted input-wrapper & labelDirective to signals (Breaking change) (#109785) [Catherine Arnould - 7/9/2024]
  - Added possibility to use a keyword global filter in table filters (#114005) [Dawid - 7/15/2024]
  - Added phone input field (#112706) [Catherine Arnould - 6/20/2024]

- **Theme & Effects**
  - Improved theme switch performance (#114530) [Catherine Arnould - 7/3/2024]
  - Improved `effect()` performance (#113944) [Catherine Arnould - 7/1/2024]

- **Calendar**
  - Added functionality to empty calendar selection when clicking outside [Lievens Régine - 7/15/2024]

### Bug Fixes
- **Sidebar**
  - Fixed sidebar issues after rebasing on develop with Transloco switch [HJAK - 7/12/2024]
  - Sidebar filter values now reset to currently active filters when opened (#113725) [HJAK - 6/28/2024]
  - Fixed sidebar [Dawid - 7/15/2024]

- **Table Filters**
  - Fixed active state in table filters when more than 0 filters are applied [Gaetan Vander Linden - 6/28/2024]
  - Fixed issues related to table filters and actions [HJAK - 7/12/2024]

- **Calendar**
  - Fixed calendar bugs [NHX7200 - 6/28/2024]

- **Input & Overlay**
  - Fixed overlay position issue (#114426) [Catherine Arnould - 7/3/2024]
  - Fixed issues with `onlyTime` in calendar input and added related unit tests [NHX7200 - 7/5/2024]

### Style Updates
- **Navigation & Sidebar**
  - Updated navigation styles [Gaetan Vander Linden - 7/9/2024]
  - Improved responsive layout structure [Gaetan Vander Linden - 7/15/2024]

- **Buttons & Links**
  - Updated button and link focus styles [Gaetan Vander Linden - 7/9/2024]
  - Applied styling to input phone group [Gaetan Vander Linden - 7/4/2024]

- **Table**
  - Styled table actions [Gaetan Vander Linden - 7/2/2024]
  - Styled table filters [Gaetan Vander Linden - 7/11/2024]

### CI/CD
- **Menu & Sidebar**
  - Added dynamic logo name for sidebar menu [Gaetan Vander Linden - 7/17/2024]
  - Improved side menu demo page [Gaetan Vander Linden - 7/16/2024]
  - Removed focus after done-cancel actions [Gaetan Vander Linden - 7/16/2024]
  - Layout demo page for phone input [Gaetan Vander Linden - 7/4/2024]

- **Miscellaneous**
  - Dismissed mask for popup and sheet [Gaetan Vander Linden - 6/28/2024]

### Documentation
- **Calendar**
  - Added documentation for calendar constructor and usage [NHX7200 - 7/16/2024]

### Tests
- **Menu & Navigation**
  - Added tests for various menu and navigation components [Sabrina Delvaux - 7/9/2024]

- **Input & Overlay**
  - Added unit tests for input and overlay components [Catherine Arnould - 6/27/2024]

### Miscellaneous
- **Code Cleanup**
  - Performed general code cleanup [NHX7200 - 6/28/2024]

  ## [3.0.11-alpha.4 - 17.0.12-alpha.7] - 2024-07-18

### Features
- **Bulk Actions**
  - Implemented bulk actions for tables (#96810) [Commit: 3deb2474]
  - Added tristate checkbox on bulk table actions (#105889) [Commit: bce6d688]
  - Adjusted bulk actions after rebasing on develop [Commit: ba80e43a]

- **Input**
  - Created complex form template and converted input-wrapper & labelDirective to signals (Breaking change) (#109785) [Commit: 53fe58f7]
  - Added possibility to use a keyword global filter in table filters (#114005) [Commit: 68874d43]
  - Added phone input field (#112706) [Commit: eeb988ce]

- **Theme & Effects**
  - Improved theme switch performance (#114530) [Commit: f093b998]
  - Improved `effect()` performance (#113944) [Commit: 50d9c317]

- **Calendar**
  - Added functionality to empty calendar selection when clicking outside [Commit: 1a4bf439]

### Bug Fixes
- **Sidebar**
  - Fixed sidebar issues after rebasing on develop with Transloco switch [Commit: b227374a]
  - Sidebar filter values now reset to currently active filters when opened (#113725) [Commit: 5f4334bc]
  - Fixed sidebar [Commit: 1e7640df]

- **Table Filters**
  - Fixed active state in table filters when more than 0 filters are applied [Commit: ba022d65]
  - Fixed issues related to table filters and actions [Commit: 38de901b]

- **Calendar**
  - Fixed calendar bugs [Commit: 23de13a2]

- **Input & Overlay**
  - Fixed overlay position issue (#114426) [Commit: 903662ec]
  - Fixed issues with `onlyTime` in calendar input and added related unit tests [Commit: 48e75f78]

### Style Updates
- **Navigation & Sidebar**
  - Updated navigation styles [Commit: 5661377f]
  - Improved responsive layout structure [Commit: 3d14c745]

- **Buttons & Links**
  - Updated button and link focus styles [Commit: 61236f1a]
  - Applied styling to input phone group [Commit: 8ef3b2c3]

- **Table**
  - Styled table actions [Commit: c5337787]
  - Styled table filters [Commit: b5e48628]

### CI/CD
- **Menu & Sidebar**
  - Added dynamic logo name for sidebar menu [Commit: 4fa50f95]
  - Improved side menu demo page [Commit: c7f88b5b]
  - Removed focus after done-cancel actions [Commit: fd67c978]
  - Layout demo page for phone input [Commit: e439e8f5]

- **Miscellaneous**
  - Dismissed mask for popup and sheet [Commit: a5d1ec1a]

### Documentation
- **Calendar**
  - Added documentation for calendar constructor and usage [Commit: 140929c8]

### Tests
- **Menu & Navigation**
  - Added tests for various menu and navigation components [Commit: 2f13c6b5]

- **Input & Overlay**
  - Added unit tests for input and overlay components [Commit: 17b7b4f3]

### Miscellaneous
- **Code Cleanup**
  - Performed general code cleanup [Commit: 4963d78f]