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
  ButtonPlaceholderPageComponent,
  CardComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  ColorsPageComponent,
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
  GridsPageComponent,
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
  MessagesComponent,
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
  SpacingsPageComponent,
  ErrorPageComponent,
  FallbackImageComponent,
  WelcomePageComponent,
  TableFilterPageComponent,
  PasswordPageComponent,
  PhoneInputPageComponent,
  TableBulkActionsPageComponent,
  ViewTogglePageComponent,
  DataTagPageComponent
} from './demo-pages';
import { EmailTemplateComponent } from './demo-pages/email-template/email-template.component';

export enum StatusClass {
  TO_DEVELOP,
  WORK_IN_PROGRESS,
  TO_VALIDATE,
  VALIDATED,
}

export const foundationRoutes: Routes = [
  {
    path: 'colors',
    component: ColorsPageComponent,
    title: 'Colors',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'colors-page.component' },
  },
  {
    path: 'grids',
    component: GridsPageComponent,
    title: 'Grids',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS, fileName: 'grids-page.component' },
  },
  {
    path: 'spacings',
    component: SpacingsPageComponent,
    title: 'Spacings',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'spacings-page.component' },
  }
];

export const visualsMediaRoutes: Routes = [
  {
    path: 'app-name',
    component: AppnameLogoPageComponent,
    title: 'App Name',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'appname-logo-page.component' },
  },
  {
    path: 'icons',
    component: IconsComponent,
    title: 'Icons',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'icons.component'  },
  },
  {
    path: 'illustrative-icons',
    component: IllustrativeIconsComponent,
    title: 'Illustrative Icons',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'illustrative-icons.component'  },
  },
  {
    path: 'fallback-image',
    component: FallbackImageComponent,
    title: 'Image',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS, fileName: 'fallback-image.component'  },
  },
  {
    path: 'infrabel-logo',
    component: LogoPageComponent,
    title: 'Infrabel Logo',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'logo-page.component'  },
  },
  {
    path: 'symbols',
    component: SymbolsPageComponent,
    title: 'Symbols',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'symbols-page.component' },
  },
];

export const actionRoutes: Routes = [
  {
    path: 'action-button',
    component: ActionButtonPageComponent,
    title: 'Action Button',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'action-button-page.component'  },
  },
  {
    path: 'action-menu',
    component: DemoActionMenuComponent,
    title: 'Action Menu',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'action-menu.component'  },
  },
  {
    path: 'buttons',
    component: ButtonComponent,
    title: 'Button',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'button.component'  },
  },
  {
    path: 'icon-button',
    component: IconButtonComponent,
    title: 'Button Icon',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'icon-button.component'  },
  },
  {
    path: 'link-button',
    component: LinkButtonComponent,
    title: 'Button Link',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'link-button.component'  },
  },
  {
    path: 'placeholder-button',
    component: ButtonPlaceholderPageComponent,
    title: 'Button Placeholder',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'button-placeholder-page.component'  },
  },
];
export const formRoutes: Routes = [
  {
    path: 'checkbox',
    component: CheckboxComponent,
    title: 'Checkbox',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'checkbox.component'  },
  },
  {
    path: 'checkbox-3-state',
    component: Checkbox3StateComponent,
    title: 'Checkbox (3 states)',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'checkbox-3-state.component'  },
  },
  {
    path: 'input-counter',
    component: CounterComponent,
    title: 'Counter',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'counter.component'  },
  },
  {
    path: 'date-time-picker',
    component: DateTimePickerComponent,
    title: 'Date Time Picker',
    data: { statusClass: StatusClass.TO_VALIDATE, fileName: 'date-time-picker.component'  },
  },
  {
    path: 'upload',
    component: FileUploadComponent,
    title: 'File Upload',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'file-upload.component'  },
  },
  {
    path: 'input-text',
    component: InputTextComponent,
    title: 'Input Text',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'input-text.component'  },
  },
  {
    path: 'input-wrapper',
    component: DemoInputWrapperComponent,
    title: 'Input Wrapper',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'demo-input-wrapper.component'  },
  },
  {
    path: 'password',
    component: PasswordPageComponent,
    title: 'Password input',
    data: { statusClass: StatusClass.TO_VALIDATE, fileName: 'password-page.component'  },
  },
  {
    path: 'radio-button',
    component: RadioButtonComponent,
    title: 'Radio button',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'radio-button.component'  },
  },
  {
    path: 'input-search',
    component: SearchBarComponent,
    title: 'Search',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'search-bar.component'  },
  },
  {
    path: 'dropdown',
    component: DropdownComponent,
    title: 'Select Dropdown',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'dropdown.component'  },
  },
  {
    path: 'input-slider',
    component: SliderComponent,
    title: 'Slider',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'slider.component'  },
  },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Switch',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'input-switch.component'  },
  },
  {
    path: 'text-area',
    component: TextAreaComponent,
    title: 'Textarea',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'text-area.component'  },
  },
  {
    path: 'phone-input',
    component: PhoneInputPageComponent,
    title: 'Phone input',
    data: { statusClass: StatusClass.TO_VALIDATE, fileName: 'phone-input-page.component'  },
  },
];

export const navigationRoutes: Routes = [
  {
    path: 'breadcrumb',
    component: BreadcrumbPageComponent,
    title: 'Breadcrumb',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'breadcrumb-page.component'  },
  },
  {
    path: 'footer-navigation',
    component: FooterComponent,
    title: 'Footer',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'footer.component'  },
  },
  {
    path: 'language-switch',
    component: DemoLanguageSwitchComponent,
    title: 'Language Switch',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'demo-language-switch.component'  },
  },
  {
    path: 'header-navigation',
    component: HeaderNavigationComponent,
    title: 'Navigation Header',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'header-navigation.component'  },
  },

  {
    path: 'side-navigation',
    component: DemoSideNavigationComponent,
    title: 'Navigation Side',
    data: { statusClass: StatusClass.TO_VALIDATE, fileName: 'demo-side-navigation.component'  },
  },
  {
    path: 'pagination',
    component: PaginatorComponent,
    title: 'Pagination',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'paginator.component'  },
  },
  {
    path: 'table-pagination',
    component: TablePaginatorComponent,
    title: 'Pagination Table',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'table-paginator.component'  },
  },
  {
    path: 'stepper',
    component: StepperComponent,
    title: 'Stepper',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'stepper.component'  },
  },
  {
    path: 'tabs',
    component: TabsComponent,
    title: 'Tabs',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'tabs.component'  },
  },
  {
    path: 'theme-switch',
    component: DemoThemeSwitchComponent,
    title: 'Theme switch',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'theme-switch.component'  },
  },
  {
    path: 'view-toggle',
    component: ViewTogglePageComponent,
    title: 'View toggle',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'view-toggle-page.component'  },
  },
];

export const listTablesRoutes: Routes = [
  {
    path: 'listbox',
    component: ListComponent,
    title: 'Listbox',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'list.component'  },
  },
  {
    path: 'table',
    component: TableComponent,
    title: 'Table',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'table.component'  },
  },
  {
    path: 'bulk-actions',
    component: TableBulkActionsPageComponent,
    title: 'Table Bulk Actions',
    data: { statusClass: StatusClass.TO_VALIDATE, fileName: 'table-bulk-actions-page.component'  },
  },
  {
    path: 'drag-drop-table',
    component: TableDragComponent,
    title: 'Table Drag & Drop',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'table-drag.component'  },
  },
  {
    path: 'filters',
    component: TableFilterPageComponent,
    title: 'Table Filters',
    data: { statusClass: StatusClass.TO_VALIDATE, fileName: 'table-filter-page.component'  },
  },
  {
    path: 'table-styles',
    component: TableStylesPageComponent,
    title: 'Table Styles',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'table-styles-page.component'  },
  },
];

export const contentBlocksRoutes: Routes = [
  {
    path: 'accordion',
    component: AccordionComponent,
    title: 'Accordion',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'accordion.component'  },
  },
  {
    path: 'accordionfaq',
    component: AccordionFAQComponent,
    title: 'Accordion FAQ',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'accordionfaq.component'  },
  },
  {
    path: 'card',
    component: CardComponent,
    title: 'Card',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'card.component'  },
  },
  {
    path: 'carousel',
    component: CarouselComponent,
    title: 'Carousel',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'carousel.component'  },
  },
  {
    path: 'content-layout',
    component: ContentLayoutComponent,
    title: 'Content Layout',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'content-layout.component'  },
  },
  {
    path: 'tile',
    component: TileComponent,
    title: 'Tile',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'tile.component'  },
  },
];

export const overlaysRoutes: Routes = [
  {
    path: 'basket',
    component: BasketPageComponent,
    title: 'Basket Dropdown',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'basket-page.component'  },
  },
  {
    path: 'notifications',
    component: NotificationsPageComponent,
    title: 'Notifications Dropdown',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'notifications-page.component'  },
  },
  {
    path: 'popup-dialog',
    component: PopupDialogComponent,
    title: 'Popup dialog',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'popup-dialog.component'  },
  },
  {
    path: 'sheet-dialog',
    component: SheetDialogComponent,
    title: 'Sheet dialog',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'sheet-dialog.component'  },
  },
  {
    path: 'toaster',
    component: ToasterPageComponent,
    title: 'Toaster',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'toasterpage.component'  },
  },
  {
    path: 'tooltip',
    component: TooltipComponent,
    title: 'Tooltip',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'tooltip.component'  },
  },
];

export const indicatorsRoutes: Routes = [
  {
    path: 'avatar',
    component: AvatarComponent,
    title: 'Avatar',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'avatar.component'  },
  },
  {
    path: 'badge',
    component: BadgeComponent,
    title: 'Badge',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'badge.component'  },
  },
  {
    path: 'divider',
    component: DividerComponent,
    title: 'Divider',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'divider.component'  },
  },
  {
    path: 'loader',
    component: LoaderSpinnerComponent,
    title: 'Loader',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'loader-spinner.component'  },
  },
  {
    path: 'messages',
    component: MessagesComponent,
    title: 'Messages',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS, fileName: 'messages.component'  },
  },
  {
    path: 'progress-bar',
    component: ProgressBarDemoComponent,
    title: 'Progress Bar',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'progress-bar.component'  },
  },
  {
    path: 'scrollbar',
    component: ScrollbarPageComponent,
    title: 'Scrollbar',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'scrollbar-page.component'  },
  },
  {
    path: 'skeleton-loading',
    component: SkeletonPageComponent,
    title: 'Skeleton Loading',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'skeleton-page.component'  },
  },
  {
    path: 'status-chip',
    component: StatusComponent,
    title: 'Status/Chip',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'status.component'  },
  },
  {
    path: 'tag',
    component: TagPageComponent,
    title: 'Tag',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'tag-page.component'  },
  },
  {
    path: 'data-tag',
    component: DataTagPageComponent,
    title: 'Data tag',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS, fileName: 'data-tag.component'  },
  },
];
export const layoutsRoutes: Routes = [
  {
    path: 'app-layout-centered',
    component: AppLayoutCenteredPageComponent,
    title: 'App centered layout',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'app-layout-centered-page.component'  },
  },
  {
    path: 'app-layout-sidebar',
    component: AppLayoutSidebarPageComponent,
    title: 'App sidebar layout',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'app-layout-sidebar-page.component'  },
  },
  {
    path: 'error-page',
    component: ErrorPageComponent,
    title: 'Error page layout',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'error-page.component'  },
  },
  {
    path: 'email-template',
    component: EmailTemplateComponent,
    title: 'Email template',
    data: { statusClass: StatusClass.VALIDATED, fileName: 'email-template.component'  },
  },
];

export const routes: Routes = [
  {
    path: '',
    component: WelcomePageComponent,
    title: 'Design System',
  },

  ...foundationRoutes,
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

