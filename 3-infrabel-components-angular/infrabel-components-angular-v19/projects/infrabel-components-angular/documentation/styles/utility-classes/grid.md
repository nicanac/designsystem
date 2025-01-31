# Make a Grid

## Assign class **.grid** to the parent of an elements list.
Adding **.grid** class will set up your container as flex wrapping list and prepare the layout for displaying list items as a grid.


## Define width of list items.
Assign **.col-{value}** class to the items of the list based on 12 columns grid

```html
<div class="grid">
  <nav class="col-4">
    Menu
  <nav>
  <main class="col-8">
    ...
  </main>
  ...
</div>
```


# Media query prefixes

Use breakpoints classes prefix to apply columns sizing variations from X pixels or until X pixels screenwidth. 
Columns classes are mobile first, you can't use .max-... prefixes using max-width media queries.
See the examples below.

| Class exemples| |
|--|--|
| .tablet:col-8|  Takes 8columns wide from  768px screen width (min-width) |
| .desktop:col-fixed |  Assign fixed width to item from  992px screen width (min-width) |

```html
<div class="grid">
  <nav class="col-12 tablet:col-4">
    Menu
  <nav>
  <main class="col-12 tablet:col-8">
    ...
  </main>
  ...
</div>
```
More about [Class Prefixes for media queries ](https://dev.azure.com/INFRABEL/i-ict-213/_wiki/wikis/i-ict-213.wiki/4848/Media-Query-Prefixes)


