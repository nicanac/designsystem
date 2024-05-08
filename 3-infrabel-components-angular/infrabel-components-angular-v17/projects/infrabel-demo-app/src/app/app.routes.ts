import { Routes } from '@angular/router';
import {
  AccordionComponent,
  AccordionFAQComponent,
  ActionButtonPageComponent,
  AppnameLogoPageComponent,
  AvatarComponent,
  BadgeComponent,
  BasketPageComponent,
  BreadcrumbPageComponent,
  ButtonComponent,
  CardComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  CounterComponent,
  CustomDatePickerComponent,
  DatePickerComponent,
  DemoActionMenuComponent,
  DemoInputWrapperComponent,
  DemoLanguageSwitchComponent,
  DemoThemeSwitchComponent,
  DividerComponent,
  DropdownComponent,
  EmptyPageComponent,
  FileUploadComponent,
  FooterComponent,
  HeaderNavigationComponent,
  IconButtonComponent,
  IconsComponent,
  IllustrativeIconsComponent,
  InputSwitchComponent,
  InputTextComponent,
  LinkButtonComponent,
  ListComponent,
  LoaderSpinnerComponent,
  LogoPageComponent,
  NotificationsPageComponent,
  PaginatorComponent,
  PopupDialogComponent,
  ProgressBarDemoComponent,
  RadioButtonComponent,
  RangeDatePickerComponent,
  ScrollbarPageComponent,
  SearchBarComponent,
  SheetDialogComponent,
  StatusComponent,
  StepperComponent,
  TableComponent,
  SubNavigationComponent,
  TableDragComponent,
  TablePaginatorComponent,
  TabsComponent,
  TagPageComponent,
  TextAreaComponent,
  TileComponent,
  TimePickerPageComponent,
  ToasterPageComponent,
  TooltipComponent,
  SliderComponent,
  CarouselComponent,
  ContentLayoutComponent,
  SkeletonPageComponent
} from './demo-pages';
import { FallbackImageComponent } from './demo-pages/fallback-image/fallback-image.component';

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
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'logo',
    component: LogoPageComponent,
    title: 'Logo',
    data: { statusClass: StatusClass.VALIDATED },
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
    data: { statusClass: StatusClass.VALIDATED },
  },
];

export const actionRoutes: Routes = [
  {
    path: 'buttons',
    component: ButtonComponent,
    title: 'Button',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'icon-button',
    component: IconButtonComponent,
    title: 'Icon Button',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'link-button',
    component: LinkButtonComponent,
    title: 'Link Button',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'theme-switch',
    component: DemoThemeSwitchComponent,
    title: 'Theme switch',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'action-button',
    component: ActionButtonPageComponent,
    title: 'Action Button',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'action-menu',
    component: DemoActionMenuComponent,
    title: 'Action menu',
    data: { statusClass: StatusClass.TO_VALIDATE },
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
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'text-area',
    component: TextAreaComponent,
    title: 'Text area',
    data: { statusClass: StatusClass.VALIDATED },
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
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'checkbox-3-state',
    component: Checkbox3StateComponent,
    title: 'Checkbox (3 states)',
    data: { statusClass: StatusClass.VALIDATED },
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
    path: 'custom-date-picker',
    component: CustomDatePickerComponent,
    title: 'Custom Date Picker',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'range-date-picker',
    component: RangeDatePickerComponent,
    title: 'Range Date Picker',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'time-picker',
    component: TimePickerPageComponent,
    title: 'Time picker',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Switch',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'input-counter',
    component: CounterComponent,
    title: 'Counter',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'input-search',
    component: SearchBarComponent,
    title: 'Search',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'input-slider',
    component: SliderComponent,
    title: 'Slider',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  // {
  //  path: 'input-files',
  //  component: EmptyPageComponent,
  //  title: 'Upload',
  //  data: { statusClass: StatusClass.TO_DEVELOP },
  // },
  // {
  //   path: 'list-select',
  //   component: ListboxComponent,
  //   title: 'List select',
  //   data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  // },
  {
    path: 'upload',
    component: FileUploadComponent,
    title: 'Upload',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const navigationRoutes: Routes = [
  {
    path: 'breadcrumb',
    component: BreadcrumbPageComponent,
    title: 'Breadcrumb',
    data: { statusClass: StatusClass.TO_VALIDATE },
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
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'table-pagination',
    component: TablePaginatorComponent,
    title: 'Pagination Table',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'header-navigation',
    component: HeaderNavigationComponent,
    title: 'Header navigation',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'sub-navigation',
    component: SubNavigationComponent,
    title: 'Sub navigation',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'footer-navigation',
    component: FooterComponent,
    title: 'Footer navigation',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'stepper',
    component: StepperComponent,
    title: 'Stepper',
    data: { statusClass: StatusClass.TO_VALIDATE },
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
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'filters',
    component: EmptyPageComponent,
    title: 'Table Filters',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'bulk-actions',
    component: EmptyPageComponent,
    title: 'Table Bulk Actions',
    data: { statusClass: StatusClass.TO_DEVELOP },
  },
  {
    path: 'drag-drop-table',
    component: TableDragComponent,
    title: 'Table Drag & Drop',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
];

export const contentBlocksRoutes: Routes = [
  {
    path: 'tile',
    component: TileComponent,
    title: 'Tile',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'card',
    component: CardComponent,
    title: 'Card',
    data: { statusClass: StatusClass.VALIDATED },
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
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'carousel',
    component: CarouselComponent,
    title: 'Carousel',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'content-layout',
    component: ContentLayoutComponent,
    title: 'Content Layout',
    data: { statusClass: StatusClass.VALIDATED },
  },
];

export const overlaysRoutes: Routes = [
  {
    path: 'tooltip',
    component: TooltipComponent,
    title: 'Tooltip',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'notifications',
    component: NotificationsPageComponent,
    title: 'Notifications Dropdown',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'basket',
    component: BasketPageComponent,
    title: 'Basket Dropdown',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'popup-dialog',
    component: PopupDialogComponent,
    title: 'Popup dialog',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'sheet-dialog',
    component: SheetDialogComponent,
    title: 'Sheet dialog',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'toaster',
    component: ToasterPageComponent,
    title: 'Toaster',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
];

export const indicatorsRoutes: Routes = [
  {
    path: 'avatar',
    component: AvatarComponent,
    title: 'Avatar',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'badge',
    component: BadgeComponent,
    title: 'Badge',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'status-chip',
    component: StatusComponent,
    title: 'Status/Chip',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'tag',
    component: TagPageComponent,
    title: 'Tag',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'skeleton-loading',
    component: SkeletonPageComponent,
    title: 'Skeleton Loading',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'progress-bar',
    component: ProgressBarDemoComponent,
    title: 'Progress Bar',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'loader',
    component: LoaderSpinnerComponent,
    title: 'Loader',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'scrollbar',
    component: ScrollbarPageComponent,
    title: 'Scrollbar',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'divider',
    component: DividerComponent,
    title: 'Divider',
    data: { statusClass: StatusClass.VALIDATED },
  },
];

export const directivesRoutes: Routes = [
  {
    path: 'fallback-image',
    component: FallbackImageComponent,
    title: 'Fallback image directive',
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
  ...directivesRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

