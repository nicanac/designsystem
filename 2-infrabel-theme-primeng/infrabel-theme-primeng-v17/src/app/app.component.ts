import { CommonModule, DOCUMENT } from '@angular/common';
import {
  ApplicationRef,
  Component,
  Inject,
  WritableSignal,
  signal,
} from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { ConfirmationService } from 'primeng/api';
import { AnimateModule } from 'primeng/animate';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { CheckboxModule } from 'primeng/checkbox';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { MultiSelectModule } from 'primeng/multiselect';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { PaginatorModule } from 'primeng/paginator';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { SidebarModule } from 'primeng/sidebar';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TimelineModule } from 'primeng/timeline';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { SkeletonModule } from 'primeng/skeleton';
import { TriStateCheckboxModule } from 'primeng/tristatecheckbox';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { CarouselModule } from 'primeng/carousel';
import { ChipsModule } from 'primeng/chips';
import { ContextMenuModule } from 'primeng/contextmenu';
import { ColorPickerModule } from 'primeng/colorpicker';
import { FileUploadModule } from 'primeng/fileupload';
import { GalleriaModule } from 'primeng/galleria';
import { ImageModule } from 'primeng/image';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputMaskModule } from 'primeng/inputmask';
import { InputNumberModule } from 'primeng/inputnumber';
import { KnobModule } from 'primeng/knob';
import { KeyFilterModule } from 'primeng/keyfilter';
import { ListboxModule } from 'primeng/listbox';
import { MessagesModule } from 'primeng/messages';
import { MegaMenuModule } from 'primeng/megamenu';
import { MenuModule } from 'primeng/menu';
import { MenubarModule } from 'primeng/menubar';
import { PanelMenuModule } from 'primeng/panelmenu';
import { PanelModule } from 'primeng/panel';
import { StepsModule } from 'primeng/steps';
import { PasswordModule } from 'primeng/password';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { ProgressBarModule } from 'primeng/progressbar';
import { RippleModule } from 'primeng/ripple';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SliderModule } from 'primeng/slider';
import { SpeedDialModule } from 'primeng/speeddial';
import { TabMenuModule } from 'primeng/tabmenu';
import { TabViewModule } from 'primeng/tabview';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { SplitButtonModule } from 'primeng/splitbutton';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { TreeSelectModule } from 'primeng/treeselect';
import { BadgeModule } from 'primeng/badge';
import { BlockUIModule } from 'primeng/blockui';
import { InplaceModule } from 'primeng/inplace';
import { ScrollTopModule } from 'primeng/scrolltop';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DeferModule } from 'primeng/defer';
import { StyleClassModule } from 'primeng/styleclass';
import { AnimateOnScrollModule } from 'primeng/animateonscroll';
import { AutoFocusModule } from 'primeng/autofocus';
// import { ChartModule } from 'primeng/chart';
import { DockModule } from 'primeng/dock';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { SplitterModule } from 'primeng/splitter';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { FieldsetModule } from 'primeng/fieldset';
import { DataViewModule } from 'primeng/dataview';
import { OrderListModule } from 'primeng/orderlist';
import { OrganizationChartModule } from 'primeng/organizationchart';
import { PickListModule } from 'primeng/picklist';
import { ScrollerModule } from 'primeng/scroller';
// import { EditorModule } from 'primeng/editor';

const primeNGModules = [
  BlockUIModule,
  BadgeModule,
  InplaceModule,
  ScrollTopModule,
  ProgressSpinnerModule,
  DeferModule,
  StyleClassModule,
  AnimateOnScrollModule,
  AutoFocusModule,
  // ChartModule,
  DockModule,
  BreadcrumbModule,
  DynamicDialogModule,
  SplitterModule,
  CardModule,
  DividerModule,
  FieldsetModule,
  DataViewModule,
  OrderListModule,
  OrganizationChartModule,
  PickListModule,
  ScrollerModule,
  // EditorModule,
  AccordionModule,
  AnimateModule,
  AutoCompleteModule,
  AvatarModule,
  AvatarGroupModule,
  ButtonModule,
  CalendarModule,
  CarouselModule,
  CheckboxModule,
  ChipsModule,
  ColorPickerModule,
  ConfirmPopupModule,
  ConfirmDialogModule,
  ContextMenuModule,
  DialogModule,
  DropdownModule,
  FileUploadModule,
  FormsModule,
  GalleriaModule,
  ImageModule,
  InputGroupModule,
  InputGroupAddonModule,
  InputMaskModule,
  InputNumberModule,
  InputSwitchModule,
  InputTextModule,
  InputTextareaModule,
  KnobModule,
  ListboxModule,
  MessagesModule,
  MegaMenuModule,
  MenuModule,
  MenubarModule,
  MultiSelectModule,
  OverlayPanelModule,
  PaginatorModule,
  PanelModule,
  PanelMenuModule,
  PasswordModule,
  ProgressBarModule,
  RadioButtonModule,
  RatingModule,
  ReactiveFormsModule,
  RippleModule,
  RouterModule,
  ScrollPanelModule,
  SelectButtonModule,
  SidebarModule,
  SkeletonModule,
  SliderModule,
  SpeedDialModule,
  SplitButtonModule,
  StepsModule,
  TableModule,
  TabMenuModule,
  TabViewModule,
  TieredMenuModule,
  TagModule,
  TimelineModule,
  ToastModule,
  ToggleButtonModule,
  TooltipModule,
  TreeSelectModule,
  TriStateCheckboxModule,
];
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ...primeNGModules],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'infrabel-theme-primeng-v17';
  isLight = true;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private appRef: ApplicationRef
  ) {}
  switchTheme() {
    let themeLink = this.document.getElementById(
      'style-mode'
    ) as HTMLLinkElement;
    this.isLight = !this.isLight;
    if (themeLink.href.includes('light')) {
      themeLink.href = `infrabel-dark-mode.css`;
    } else {
      themeLink.href = `infrabel-light-mode.css`;
    }
  }
}
