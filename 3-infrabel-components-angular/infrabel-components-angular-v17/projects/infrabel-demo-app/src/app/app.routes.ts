import { Routes } from '@angular/router';
import {
  AccordionComponent,
  AccordionFAQComponent,
  AppnameLogoPageComponent,
  AvatarComponent,
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  CounterComponent,
  DatePickerComponent,
  DemoActionMenuComponent,
  DemoInputWrapperComponent,
  DemoLanguageSwitchComponent,
  DemoThemeSwitchComponent,
  DividerComponent,
  DropdownComponent,
  EmptyPageComponent,
  FooterComponent,
  IconButtonComponent,
  IconsComponent,
  InputSwitchComponent,
  InputTextComponent,
  LinkButtonComponent,
  ListComponent,
  ListboxComponent,
  PaginatorComponent,
  PopupDialogComponent,
  ProgressBarDemoComponent,
  RadioButtonComponent,
  RangeDatePickerComponent,
  SearchBarComponent,
  SheetDialogComponent,
  StatusComponent,
  TableComponent,
  TablePaginatorComponent,
  TabsComponent,
  TagPageComponent,
  TextAreaComponent,
  TileComponent,
  TimePickerPageComponent,
  TooltipComponent,
  CarouselComponent
} from './demo-pages';
import { IllustrativeIconsComponent } from './demo-pages/illustrative-icons/illustrative-icons.component';
import { FormTestPageComponent } from './demo-pages/form-test-page/form-test-page.component';
import { ControlValueAccessorPageComponent } from './demo-pages/control-value-accessor-page/control-value-accessor-page.component';

export enum StatusClass {
  TO_DEVELOP,
  WORK_IN_PROGRESS,
  TO_VALIDATE,
  VALIDATED,
}

export const visualsMediaRoutes: Routes = [
  {
    path: '',
    component: AppnameLogoPageComponent,
    title: 'Appname Logo',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'logo',
    component: EmptyPageComponent,
    title: 'Logo',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'icons',
    component: IconsComponent,
    title: 'Icons',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'illustrative-icons',
    component: IllustrativeIconsComponent,
    title: 'Illustrative Icons',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
];

export const actionRoutes: Routes = [
  {
    path: 'buttons',
    component: ButtonComponent,
    title: 'Button',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'icon-button',
    component: IconButtonComponent,
    title: 'Icon Button',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'link-button',
    component: LinkButtonComponent,
    title: 'Link Button',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'theme-switch',
    component: DemoThemeSwitchComponent,
    title: 'Theme switch',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'action-button',
    component: EmptyPageComponent,
    title: 'Action Button',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'action-menu',
    component: DemoActionMenuComponent,
    title: 'Action menu',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];
export const formRoutes: Routes = [
  {
    path: 'input-wrapper',
    component: DemoInputWrapperComponent,
    title: 'Input wrapper',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'input-text',
    component: InputTextComponent,
    title: 'Input Text',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'text-area',
    component: TextAreaComponent,
    title: 'Text area',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'dropdown',
    component: DropdownComponent,
    title: 'Dropdown',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'checkbox',
    component: CheckboxComponent,
    title: 'Checkbox',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'checkbox-3-state',
    component: Checkbox3StateComponent,
    title: 'Checkbox (3 states)',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'radio-button',
    component: RadioButtonComponent,
    title: 'Radio button',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'date-picker',
    component: DatePickerComponent,
    title: 'Date Picker',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'time-picker',
    component: TimePickerPageComponent,
    title: 'Time picker',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Switch',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'input-counter',
    component: CounterComponent,
    title: 'Counter',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'search-bar',
    component: SearchBarComponent,
    title: 'Search Bar',
  },
  {
    path: 'input-search',
    component: EmptyPageComponent,
    title: 'Search',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'input-slider',
    component: EmptyPageComponent,
    title: 'Slider',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'input-files',
    component: EmptyPageComponent,
    title: 'Upload',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'range-date-picker',
    component: RangeDatePickerComponent,
    title: 'Range Date Picker',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'list-select',
    component: ListboxComponent,
    title: 'List select',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const navigationRoutes: Routes = [
  {
    path: 'breadcrumb',
    component: EmptyPageComponent,
    title: 'Breadcrumb',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'language-switch',
    component: DemoLanguageSwitchComponent,
    title: 'Language Switch',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'pagination',
    component: PaginatorComponent,
    title: 'Pagination',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'table-pagination',
    component: TablePaginatorComponent,
    title: 'Pagination Table',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'header-navigation',
    component: EmptyPageComponent,
    title: 'Header navigation',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'footer-navigation',
    component: FooterComponent,
    title: 'Footer navigation',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'stepper',
    component: EmptyPageComponent,
    title: 'Stepper',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'tabs',
    component: TabsComponent,
    title: 'Tabs',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const listTablesRoutes: Routes = [
  {
    path: 'listbox',
    component: ListComponent,
    title: 'Listbox',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'table',
    component: TableComponent,
    title: 'Table',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'filters',
    component: EmptyPageComponent,
    title: 'Filters',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'table-sorting',
    component: EmptyPageComponent,
    title: 'Table Sorting',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'bulk-actions',
    component: EmptyPageComponent,
    title: 'Bulk Actions',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'drag-drop-table',
    component: EmptyPageComponent,
    title: 'Drag & Drop Table',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
];

export const contentBlocksRoutes: Routes = [
  {
    path: 'tile',
    component: TileComponent,
    title: 'Tile',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'card',
    component: CardComponent,
    title: 'Card',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'accordion',
    component: AccordionComponent,
    title: 'Accordion',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'accordionfaq',
    component: AccordionFAQComponent,
    title: 'Accordion FAQ',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'carrousel',
    component: CarouselComponent,
    title: 'Carrousel',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'content-layout',
    component: EmptyPageComponent,
    title: 'Content Layout',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
];

export const overlaysRoutes: Routes = [
  {
    path: 'tooltip',
    component: TooltipComponent,
    title: 'Tooltip',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'notification-dropdown',
    component: EmptyPageComponent,
    title: 'Notification dropdown',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'basket-dropdown',
    component: EmptyPageComponent,
    title: 'Basket Dropdown',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'popup-dialog',
    component: PopupDialogComponent,
    title: 'Popup dialog',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'sheet-dialog',
    component: SheetDialogComponent,
    title: 'Sheet dialog',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'toaster',
    component: EmptyPageComponent,
    title: 'Toaster',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
];

export const indicatorsRoutes: Routes = [
  {
    path: 'avatar',
    component: AvatarComponent,
    title: 'Avatar',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'badge',
    component: BadgeComponent,
    title: 'Badge',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'status-chip',
    component: StatusComponent,
    title: 'Status/Chip',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'tag',
    component: TagPageComponent,
    title: 'Tag',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'skeleton-loading',
    component: EmptyPageComponent,
    title: 'Skeleton Loading',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'progress-bar',
    component: ProgressBarDemoComponent,
    title: 'Progress Bar',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'loader',
    component: EmptyPageComponent,
    title: 'Loader',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'scrollbar',
    component: EmptyPageComponent,
    title: 'Scrollbar',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'divider',
    component: DividerComponent,
    title: 'Divider',
    data: { statusClass: StatusClass.VALIDATED },
  },
];

export const exampleRoutes: Routes = [
  {
    path: 'form-test',
    component: FormTestPageComponent,
    title: 'Form test page',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'control-value-accessor',
    component: ControlValueAccessorPageComponent,
    title: 'ControlValueAccessor page',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const routes: Routes = [
  ...navigationRoutes,
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  ...navigationRoutes,
  ...listTablesRoutes,
  ...contentBlocksRoutes,
  ...overlaysRoutes,
  ...indicatorsRoutes,
  ...exampleRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
