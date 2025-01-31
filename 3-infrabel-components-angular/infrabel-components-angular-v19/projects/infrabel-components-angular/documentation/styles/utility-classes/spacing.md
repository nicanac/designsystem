# Spacing 
## Directions

Apply spacing to specified directions:

```scss
$directions: (
  x: (left, right),
  y: (top, bottom),
  t: (top),
  r: (right),
  b: (bottom),
  l: (left),
);
```

X: used for horizontal spacing (left + right)  
Y: used for vertical spacing (top + bottom)

## Values

Values used follows the spacing guidelines of Infrabel Design System.

```scss
$spacers: (
  'auto': auto,
  '0': 0,
  'xs': calc(0.5 * $spacing-unit), // .4rem
  's': calc(1 * $spacing-unit), // .8rem
  'm': calc(1.5 * $spacing-unit), // 1.2rem
  'l': calc(2 * $spacing-unit), // 1.6rem
  'xl': calc(2.5 * $spacing-unit), // 2rem
  'xxl': calc(3 * $spacing-unit), // 2.4rem
  'big': calc(4 * $spacing-unit), // 3.2rem
);
```

# Padding (inner spacing)

Padding classes structure:  
`.p{direction}-{value}`

You can also apply padding to all directions:  
`.p-{value}`

## Some examples:

```css
.py-m {
  padding-top: 1.2rem;
  padding-bottom: 1.2rem;
}
.px-xl {
  padding-left: 2rem;
  padding-right: 2rem;
}
.pl-0 {
  padding-left: 0;
}
.pt-xl {
  padding-top: 2rem;
}
.pr-s {
  padding-right: 0.8rem;
}
```

# Margin (outer spacing)

Margin classes structure:  
`.m{direction}-{value}`

You can also apply margin to all directions:  
`.m-{value}`

## Some examples:

```css
.m-0 {
  margin: 0;
}
.mx-auto {
  margin-left: auto;
  margin-right: auto;
}
.mb-l {
  margin-bottom: 1.6rem;
}
.mr-xs {
  margin-right: 0.4rem;
}
```

# Gap (spacing between elements)

Gap property applies spacing between elements of a 'flex' parent.  
Apply the class to the parent (which has flex property).

Gap classes structure:  
`.gap-{value}`

## Some examples:

```css
.gap-s {
  gap: 0.8rem;
}
.gap-l {
  gap: 1.6rem;
}
.gap-xxl {
  gap: 2.4rem;
}
```