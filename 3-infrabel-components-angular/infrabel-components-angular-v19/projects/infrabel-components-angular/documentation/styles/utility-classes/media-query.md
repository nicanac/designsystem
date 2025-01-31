# Breakpoints

| Breakpoint| |
|--|--|
|maxlayout | 1400px |
| large | 1200px |
| desktop| 992px |
| tablet| 768px |
| phone| 480px |

Use those breakpoints name has prefix to your utility classes to control when styles are applied.

# Classes

By default, all breakpoints prefixes assign a min-width media query. Some classnames also accept max-width media queries by adding 'max' in the prefix.

**.{breakpoint}:classname**
**.max-{breakpoint}:classname**


### Some exemples

| Classes| |
|--|--|
|.phone:flex| Display flex when screen is larger than 480px |
|.tablet:flex| Display flex when screen is larger than 768px|
|.desktop:hiden| Hide when screen is larger than 992px |
|.max-desktop:hidden| Hide when screen is smaller than 992px|
|.large:col-4| Take 4 columns of grid when screen is larger than 1200px|
|.max-large:col-3| Take 3 columns of grid when screen is smaller than 1200px|

Note that in css files, those prefixed classes are written `.tablet\:hidden` but ignore the \ character when using the class in your html. 

Exemple: `<button class="tablet:hidden">`

