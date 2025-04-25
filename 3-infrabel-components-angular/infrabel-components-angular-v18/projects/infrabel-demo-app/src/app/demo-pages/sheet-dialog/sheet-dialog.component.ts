import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { FieldsetModule } from 'primeng/fieldset';
import { InputTextModule } from 'primeng/inputtext';
import { SidebarModule } from 'primeng/sidebar';
import {
  InputWrapperComponent,
  ScrollDetectDirective,
  SwipeDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { AccordionModule } from 'primeng/accordion';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-sheet-dialog',
  standalone: true,
  imports: [
    AccordionModule,
    SwipeDirective,
    FormsModule,
    SidebarModule,
    Button,
    FieldsetModule,
    InputTextModule,
    CheckboxModule,
    ScrollDetectDirective,
    InputWrapperComponent,
    DemoPageSourceComponent
  ],
  templateUrl: './sheet-dialog.component.html',
  styleUrl: './sheet-dialog.component.scss',
})
export class SheetDialogComponent {
  sidebarVisible = false;
  checkbox1 = false;
  checkbox2 = false;
  checkbox3 = false;
  checkbox4 = false;
  checkbox5 = false;
  checkbox6 = false;
  checkbox7 = false;
  checkbox8 = false;
  textInput1 = '';
  textInput2 = '';
  textInput3 = '';
  textInput4 = '';
  toggleSheet() {
    this.sidebarVisible = !this.sidebarVisible;
  }
}

