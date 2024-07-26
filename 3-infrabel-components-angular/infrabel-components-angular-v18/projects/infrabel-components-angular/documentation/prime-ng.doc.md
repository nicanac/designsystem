# PrimeNG components

Our Angular design system is mostly based on PrimNG components, sometimes enhanced with directives.

You can refer to the PrimeNG documentation for these components:

## [Avatar](https://primeng.org/avatar)

```
    <p-avatar label="AR" shape="circle" />
```

```
    <p-avatar icon="fa fa-user" size="large" shape="circle" />
```

```
    <p-avatar image="assets/images/avatar-picture.png" size="xlarge" shape="circle />
```

## [Primary button](https://primeng.org/button)

```
<p-button
  label="Submit"
  icon="far fa-trash"
  iconPos="right"
/>

```

## [Secondary button](https://primeng.org/button#outlined)

```
<p-button
  label="Submit"
  icon="far fa-trash"
  iconPos="right"
  [outlined]="true"
/>
```

## [Text button](https://primeng.org/button#text)

```
<p-button
  label="Submit"
  [text]="true"
/>
```

## [Icon button](https://primeng.org/button#icononly)

```
<p-button
  icon="far fa-check"
  [text]="true"
/>

```

## [Button link](https://primeng.org/button#link)

```
<p-button
  label="Read more"
  icon="far fa-arrow-right"
  iconPos="right"
  [link]="true"
/>

```

## [Floating action button](https://primeng.org/button)

```
<p-button
  icon="far fa-check"
  styleClass="--floating --large"
/>

```

## [Radio button](https://primeng.org/radiobutton)

If tips or validations are needed, to be preferably used with `<inf-input-wrapper>`

```
<div class="p-radiobutton-list --row">
  <p-radioButton
    value="Volkswagen"
    [(ngModel)]="car"
    label="Volkswagen"
  />
  <p-radioButton
    value="Porsche"
    [(ngModel)]="car"
    label="Porsche"
  />
</div>
```

```
<div class="p-radiobutton-list">
  <p-radioButton
    value="Apple"
    [(ngModel)]="fruit"
    label="Apple"
  />
  <p-radioButton
    value="Banana"
    [(ngModel)]="fruit"
    label="Banana"
  />
</div>

```

## [Text area](https://primeng.org/inputtextarea)

If tips or validations are needed, to be preferably used with `<inf-input-wrapper>`

```
<textarea
  pInputTextarea
  placeholder="Your message"
></textarea>

```

## [Accordion, FAQ](https://primeng.org/accordion)

```
<p-accordion
  [multiple]="true"
  [activeIndex]="[0]"
  styleClass="p-accordion--faq"
>
  <p-accordionTab />
  <p-accordionTab />
</p-accordion>

```

## [Tooltip](https://primeng.org/tooltip)

```
<button
  pButton
  class="tooltip-icon"
  pTooltip="Plain Tooltip Text"
  tooltipPosition="right"
  label="?"
  tooltipEvent="focus"
></button>
```

```
<button
  pButton
  class="tooltip-icon"
  pTooltip="<h5 class='p-tooltip-title'>Title tooltip</h5>
    <p>This is a big tooltip, here you can add a title, a description and a link</p>
    <a class='p-button p-button-link' href='https://google.com' target='_blank' rel='noopener'>Link</a>"
  tooltipEvent="focus"
  [hideDelay]="150"
  [escape]="false"
  label="?"
></button>

```

Note: hideDelay is mandatory when the tooltip has an html template such as in the 2nd example

## [Checkbox](https://primeng.org/checkbox)

If tips or validations are needed, to be preferably used with `<inf-input-wrapper>`

```
<div class="p-checkbox-list">
  <p-checkbox
    [(ngModel)]="soccerChecked"
    [binary]="true"
    label="Soccer"
  />
  <p-checkbox
    [(ngModel)]="golfChecked"
    [binary]="true"
    label="Golf"
  />
</div>

```

## [Search (input fields)](https://primeng.org/chips)

Can be a simple autocomplete. Should be used with infAutocomplete &
infOverlay directives.

```
<p-autoComplete
  #ac1
  [infAutocomplete]="dataToFilter"
  [infOverlay]="ac1"
  [(ngModel)]="selectedItem1"
  [ngModelOptions]="{ standalone: true }"
  (onSelect)="select($event)"
  placeholder="Country"
/>
```

## [Horizontal Stepper](https://primeng.org/stepper)

Horizontal stepper should be used with infStepper directive to manage the focus on the active step in the stepper.

```
<p-stepper
  infStepper
  [(activeStep)]="activeHorizontalIndex"
>
  <p-stepperPanel>
    <ng-template
      pTemplate="header"
      let-index="index"
      let-onClick="onClick"
    >
      <button
        type="button"
        class="p-stepper-header-title"
        [ngClass]="{ 'p-valid': horizontalStepValidations[index] }"
        (click)="clickOnHorizontalStepNumber(onClick, index)"
      >
        <span>Step 1</span>
        <small>Subtitle 1</small>
      </button>
    </ng-template>
    <ng-template
      pTemplate="content"
      let-nextCallback="nextCallback"
    >
      <div class="p-stepper-header-title-mobile">
        <span>Step 1</span>
        <small>Subtitle 1</small>
      </div>
      .....
      <div class="button-group">
        <p-button
          (click)="moveToNextHorizontalStep(nextCallback)"
          label="Next"
        />
      </div>
    </ng-template>
  </p-stepperPanel>
</p-stepper>
```

## [Status/Chips](https://primeng.org/chips)

```
<p-chip label="New" class="default" />
```

```
<p-chip label="Error" icon="fa-regular fa-warning" styleClass="p-chip--error" />
```

```
<p-chip label="Success" icon="fa-regular fa-check" styleClass="p-chip--success" />

```

## [Skeleton](https://primeng.org/skeleton)

**Examples**

```
<p-skeleton />
<p-skeleton class="p-skeleton--small" />
```

```
<p-skeleton class="p-skeleton--h1" />
<p-skeleton class="p-skeleton--h2" />
<p-skeleton class="p-skeleton--h3" />
<p-skeleton class="p-skeleton--h4" />
<p-skeleton class="p-skeleton--h5" />
<p-skeleton class="p-skeleton--h6" />
```

```
<div class="p-skeleton-group">
  <p-skeleton />
  <p-skeleton />
  <p-skeleton />
  <p-skeleton width="80%" />
</div>
```

```
<p-skeleton class="p-skeleton--avatar-small" />
<p-skeleton class="p-skeleton--avatar" />
<p-skeleton class="p-skeleton--avatar-large" />
```

```
<p-skeleton height="100px" class="p-skeleton--image" />
<p-skeleton height="200px" class="p-skeleton--image" />
<p-skeleton height="300px" class="p-skeleton--image" />
```

```
<div class="p-card-list --fluid">
  <p-skeleton class="p-skeleton--card" />
  <p-skeleton class="p-skeleton--card" />
</div>
```

```
<div style="width: 100%;">
  <!-- Styling wrapper div -->
  <p-skeleton  height="200px" width="200px" shape="circle" />
</div>

```

## [Table](https://primeng.org/table)

Should be used with the infScrollDetect directive.

```
<p-table
  infScrollDetect=".p-datatable-wrapper"
  dataKey="user"
>
</p-table>

```

## [Table (expand / collapse)](https://primeng.org/table#expand)

Should be used with the infScrollDetect directive.

```
<p-table
  infScrollDetect=".p-datatable-wrapper"
  dataKey="user"
>
  <ng-template
    pTemplate="body"
    let-expanded="expanded"
  >
  </ng-template>
  <ng-template
    pTemplate="rowexpansion"
  >
  </ng-template>
</p-table>

```

## [Table (draggable / reorderable rows)](https://primeng.org/table#reorder)

Should be used with the infScrollDetect directive on the table `<table>` AND the infReorderableRow directive on the row `<tr>` .

```
<p-table
    infScrollDetect=".p-datatable-wrapper"
  [value]="users"
  [reorderableColumns]="true"
>
<ng-template
  pTemplate="header"
>
  <tr>
    <th class=" cell--sticky">
      <span class="p-datatable-reorderableheader"></span>
    </th>
    <th class="cell--sticky">
    </th>
  </tr>
</ng-template>
<ng-template
  pTemplate="body"
  let-index="rowIndex"
>
  <tr infReorderableRow [pReorderableRow]="index">
    <td>
      <button
      class="fas fa-grip-vertical"
      pReorderableRowHandle
    ></button>
    </td>
    <td></td>
  </tr>
</ng-template>
</p-table>
```

## [Toggle / Switch](https://primeng.org/inputswitch)

Can be used with the LabelText Directive

```
<p-inputSwitch
  inputId="input2"
  infLabelText="This is a right label"
  infHasLabelRight
  [(ngModel)]="valueExemple2"
/>

```

## [Popup / Dialog](https://primeng.org/dialog)

Can be used with the infPopupDialogSeverity directive to change styles

```
<p-button
  (click)="visible = !visible"
  icon="far fa-icons"
  label="With close icon"
  infPopupDialogSeverity="warning"
></p-button>
<p-dialog
  [(visible)]="visible"
  [draggable]="false"
  [resizable]="false"
  [dismissableMask]="true"
  [modal]="true"
>
  <ng-template pTemplate="footer">
    <p-button
      (click)="visible = false"
      label="Button"
      [outlined]="true"
    ></p-button>
    <p-button
      (click)="visible = false"
      label="Button"
      pAutoFocus
      [autofocus]="true"
    ></p-button>
  </ng-template>
</p-dialog>

```

## List

This is pure html.

```
<ul class="listbox">
  @for (item of items; track item) {
    <li class="listbox-item">
      <span class="listbox-item-content">
        {{ item.label }} {{ item.value }}
      </span>
    </li>
  }
</ul>
```

```
<ul class="listbox">
  @for (item of items; track item) {
    <li class="listbox-item">
      <i class="fa fa-face-laugh"></i>
      <span class="listbox-item-content">
        {{ item.label }} {{ item.value }}
      </span>
    </li>
  }
</ul>

```

## [Progress Bar](https://primeng.org/progressbar)

```
<div class="p-progressBar-wrapper">
  <p-progressBar
    [showValue]="false"
    [value]="50"
  />
  <label>Loading...</label>
</div>
```

```
<div class="p-progressBar-wrapper">
  <p-progressBar
    mode="indeterminate"
    [value]="50"
  />
  <label>Loading...</label>
</div>
```

OR

```
<div class="p-progressBar-wrapper">
  <inf-loader loadingText="Loading..." />
</div>

```

## [Sheet / Sidebar](https://primeng.org/sidebar)

Should be used with infSwipe directive AND infScrollDetect directive

**Right sheet Example (bottom on mobile)**

```
<p-sidebar
  #sidebar
  infSwipe
  [(visible)]="sidebarVisible"
  [infScrollDetect]="sidebar"
  [modal]="true"
  [dismissible]="true"
>
</p-sidebar>

```

**Mobile navigation Example (right on mobile)**

```
<p-sidebar
  #sidebar
  [infScrollDetect]="sidebar"
  [(visible)]="isMobileNavVisible"
  infSwipe
  styleClass="mobile-navigation"
>
  <inf-mega-menu-mobile />
  ...
</p-sidebar>

```

## [Tile (card)](https://primeng.org/card)

```
<p-card
  header="Title section"
  subheader="Secondary text"
>
  <ng-template pTemplate="header">
    @if(isNew) {
    <p-chip
      label="New"
    ></p-chip>
    }
    <img
      alt="Card"
      class="p-card-img"
      src="assets/images/infrabel-worker.jpg"
    />
    <div class="p-card-date">{{ date | date : 'dd-MM-YYYY' }}</div>
    @if(tags) {
      <div class="p-tag-container">
        <div class="p-tag-list">
          @for(tag of tags; track tag) {
            <p-tag [value]="tag.label" class="p-highlight">
              @if (tag.icon) {
                <i [class]="tag.icon"></i>
              }
            </p-tag>
          }
        </div>
      </div>
    }
  </ng-template>

  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna. sed do eiusmoet dolore magna.</p>

  <ng-template pTemplate="footer">
    <p-button
      label="Action 2"
      [outlined]="true"
      (click)="clickBtn()"
    ></p-button>
    <p-button
      label="Action 1"
      (click)="clickBtn()"
    ></p-button>
  </ng-template>
</p-card>

```
