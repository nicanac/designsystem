import { Routes } from '@angular/router';
import {
  AccordionComponent,
  AccordionFAQComponent,
  ActionButtonPageComponent,
  AppLayoutCenteredPageComponent,
  AppLayoutSidebarPageComponent,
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
  DateTimePickerComponent,
  DemoActionMenuComponent,
  DemoInputWrapperComponent,
  DemoLanguageSwitchComponent,
  DemoSideNavigationComponent,
  DemoThemeSwitchComponent,
  DividerComponent,
  DropdownComponent,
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
  ScrollbarPageComponent,
  SearchBarComponent,
  SheetDialogComponent,
  StatusComponent,
  StepperComponent,
  SymbolsPageComponent,
  TableComponent,
  TableDragComponent,
  TableFixedScrollbarPageComponent,
  TablePaginatorComponent,
  TableStylesPageComponent,
  TabsComponent,
  TagPageComponent,
  TextAreaComponent,
  TileComponent,
  ToasterPageComponent,
  TooltipComponent,
  SliderComponent,
  CarouselComponent,
  ContentLayoutComponent,
  SkeletonPageComponent,
  ErrorPageComponent,
  FallbackImageComponent,
  WelcomePageComponent,
  TableFilterPageComponent,
  PasswordPageComponent,
  PhoneInputPageComponent,
  TableBulkActionsPageComponent,
} from './demo-pages';
import { EmailTemplateComponent } from './demo-pages/email-template/email-template.component';

export enum StatusClass {
  TO_DEVELOP,
  WORK_IN_PROGRESS,
  TO_VALIDATE,
  VALIDATED,
}

export const visualsMediaRoutes: Routes = [
  {
    path: 'app-name',
    component: AppnameLogoPageComponent,
    title: 'App Name',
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
  {
    path: 'fallback-image',
    component: FallbackImageComponent,
    title: 'Image',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'infrabel-logo',
    component: LogoPageComponent,
    title: 'Infrabel Logo',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'symbols',
    component: SymbolsPageComponent,
    title: 'Symbols',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
];

export const actionRoutes: Routes = [
  {
    path: 'action-button',
    component: ActionButtonPageComponent,
    title: 'Action Button',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'action-menu',
    component: DemoActionMenuComponent,
    title: 'Action Menu',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'buttons',
    component: ButtonComponent,
    title: 'Button',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'icon-button',
    component: IconButtonComponent,
    title: 'Button Icon',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'link-button',
    component: LinkButtonComponent,
    title: 'Button Link',
    data: { statusClass: StatusClass.VALIDATED },
  },
];
export const formRoutes: Routes = [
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
    path: 'input-counter',
    component: CounterComponent,
    title: 'Counter',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'date-time-picker',
    component: DateTimePickerComponent,
    title: 'Date Time Picker',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'upload',
    component: FileUploadComponent,
    title: 'File Upload',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'input-text',
    component: InputTextComponent,
    title: 'Input Text',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'input-wrapper',
    component: DemoInputWrapperComponent,
    title: 'Input Wrapper',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'password',
    component: PasswordPageComponent,
    title: 'Password input',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'radio-button',
    component: RadioButtonComponent,
    title: 'Radio button',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'input-search',
    component: SearchBarComponent,
    title: 'Search',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'dropdown',
    component: DropdownComponent,
    title: 'Select Dropdown',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'input-slider',
    component: SliderComponent,
    title: 'Slider',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Switch',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'text-area',
    component: TextAreaComponent,
    title: 'Textarea',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'phone-input',
    component: PhoneInputPageComponent,
    title: 'Phone input',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
];

export const navigationRoutes: Routes = [
  {
    path: 'breadcrumb',
    component: BreadcrumbPageComponent,
    title: 'Breadcrumb',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'footer-navigation',
    component: FooterComponent,
    title: 'Footer',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'language-switch',
    component: DemoLanguageSwitchComponent,
    title: 'Language Switch',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'header-navigation',
    component: HeaderNavigationComponent,
    title: 'Navigation Header',
    data: { statusClass: StatusClass.VALIDATED },
  },

  {
    path: 'side-navigation',
    component: DemoSideNavigationComponent,
    title: 'Navigation Side',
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
    path: 'stepper',
    component: StepperComponent,
    title: 'Stepper',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'tabs',
    component: TabsComponent,
    title: 'Tabs',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'theme-switch',
    component: DemoThemeSwitchComponent,
    title: 'Theme switch',
    data: { statusClass: StatusClass.VALIDATED },
  },
];

export const listTablesRoutes: Routes = [
  {
    path: 'listbox',
    component: ListComponent,
    title: 'Listbox',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'table',
    component: TableComponent,
    title: 'Table',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'bulk-actions',
    component: TableBulkActionsPageComponent,
    title: 'Table Bulk Actions',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'drag-drop-table',
    component: TableDragComponent,
    title: 'Table Drag & Drop',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'filters',
    component: TableFilterPageComponent,
    title: 'Table Filters',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'table-styles',
    component: TableStylesPageComponent,
    title: 'Table Styles',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'table-fixed-scrollbar',
    component: TableFixedScrollbarPageComponent,
    title: 'Table Fixed Scrollbar',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const contentBlocksRoutes: Routes = [
  {
    path: 'accordion',
    component: AccordionComponent,
    title: 'Accordion',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'accordionfaq',
    component: AccordionFAQComponent,
    title: 'Accordion FAQ',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'card',
    component: CardComponent,
    title: 'Card',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'carousel',
    component: CarouselComponent,
    title: 'Carousel',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'content-layout',
    component: ContentLayoutComponent,
    title: 'Content Layout',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'tile',
    component: TileComponent,
    title: 'Tile',
    data: { statusClass: StatusClass.VALIDATED },
  },
];

export const overlaysRoutes: Routes = [
  {
    path: 'basket',
    component: BasketPageComponent,
    title: 'Basket Dropdown',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'notifications',
    component: NotificationsPageComponent,
    title: 'Notifications Dropdown',
    data: { statusClass: StatusClass.VALIDATED },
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
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'toaster',
    component: ToasterPageComponent,
    title: 'Toaster',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'tooltip',
    component: TooltipComponent,
    title: 'Tooltip',
    data: { statusClass: StatusClass.VALIDATED },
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
    path: 'divider',
    component: DividerComponent,
    title: 'Divider',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'loader',
    component: LoaderSpinnerComponent,
    title: 'Loader',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'progress-bar',
    component: ProgressBarDemoComponent,
    title: 'Progress Bar',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'scrollbar',
    component: ScrollbarPageComponent,
    title: 'Scrollbar',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'skeleton-loading',
    component: SkeletonPageComponent,
    title: 'Skeleton Loading',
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
];
export const layoutsRoutes: Routes = [
  {
    path: 'app-layout-centered',
    component: AppLayoutCenteredPageComponent,
    title: 'App centered layout',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'app-layout-sidebar',
    component: AppLayoutSidebarPageComponent,
    title: 'App sidebar layout',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
  {
    path: 'error-page',
    component: ErrorPageComponent,
    title: 'Error page layout',
    data: { statusClass: StatusClass.VALIDATED },
  },
  {
    path: 'email-template',
    component: EmailTemplateComponent,
    title: 'Email template',
    data: { statusClass: StatusClass.TO_VALIDATE },
  },
];

export const routes: Routes = [
  {
    path: '',
    component: WelcomePageComponent,
    title: 'Design System',
  },

  ...navigationRoutes,
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  ...navigationRoutes,
  ...listTablesRoutes,
  ...contentBlocksRoutes,
  ...overlaysRoutes,
  ...indicatorsRoutes,
  ...layoutsRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

