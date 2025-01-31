# Flex Classes
Assign Flex classes to the closest parent of an elements list. Below classes are shortcuts to quickly assign flex display and center elements.

|Class|  |
|--|--|
| .flex | Assign display flex |
| .flex-center | Assign display flex and center children elements |
| .flex-align-center | Assign display flex and center vertically |
| .flex-justify-center | Assign display flex and center horizontally |


# Flex directions
Add direction classes to the same element to control the layout and order of the list.


|Class|  |
|--|--|
| .flex-row |  |
| .flex-row-reverse |  |
| .flex-column |  |
| .flex-column-reverse |  |

### Usage Example
```html
<ul class="flex flex-row-reverse">
  <li>Item1<li>
  <li>Item2<li>
  ...
</ul>
```

/
# Align Items
Add align classes to the same element to control alignment of the children of the list.


|Class|  |
|--|--|
| .align-items-stretch |  |
| .align-items-start |  |
| .align-items-center |  |
| .align-items-end |  |
| .align-items-baseline |  |

### Usage Example
```html
<ul class="flex align-items-end">
  <li>Item1<li>
  <li>Item2<li>
  ...
</ul>
```

/

# Justify Content
Add justify classes to the same element to control justify display of the children of the list.


|Class|  |
|--|--|
| .justify-content-start |  |
| .justify-content-end |  |
| .justify-content-center |  |
| .justify-content-between |  |
| .justify-content-around |  |
| .justify-content-evenly |  |

### Usage Example
```html
<ul class="flex justify-content-end">
  <li>Item1<li>
  <li>Item2<li>
  ...
</ul>
```
/
# Gap
Gap classes add spacings between elements of the list.
Some exemples: .gap-s, .gap-m, .gap-l ...

More details about spacing with gap classes in [ Spacing utility classes ](https://dev.azure.com/INFRABEL/i-ict-213/_wiki/wikis/i-ict-213.wiki/4844/Spacings)

/
# Force sizing
Force your element shrink or grow (inside flex parent).
|Class|  |
|--|--|
| .flex-grow |  |
| .flex-shrink |  |

### Usage Example
```html
<ul class="flex">
  <li class="flex-grow">Item1<li>
  <li>Item2<li>
  ...
</ul>
```
/
# Media query prefixes

Use breakpoints classes prefix to apply flex variations from X pixels or until X pixels screenwidth. 
Flex classes are mobile first, you can't use .max-... prefixes using max-width media queries.
See the examples below.


| Class exemples| |
|--|--|
| .phone:flex-row|  Align horizontally from  480px screen width (min-width) |
| .desktop:align-items-end|  Align to bottom from  992px screen width (min-width) |
| .large:justify-content-center|  Center horizontally from 1200px screen width (min-width) |

### Usage Example
```html
<ul class="flex flex-column align-items-center tablet:flex-row tablet:justify-content-between">
  <li>Item1<li>
  <li>Item2<li>
  ...
</ul>
```

More about [Class Prefixes for media queries ](https://dev.azure.com/INFRABEL/i-ict-213/_wiki/wikis/i-ict-213.wiki/4848/Media-Query-Prefixes)





