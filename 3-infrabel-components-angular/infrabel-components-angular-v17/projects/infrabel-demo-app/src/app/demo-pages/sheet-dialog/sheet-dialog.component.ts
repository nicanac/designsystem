import { SwipeComponent } from '../../../../../infrabel-components-angular/src/lib/swipe/swipe.component';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DividerModule } from 'primeng/divider';
import { FieldsetModule } from 'primeng/fieldset';
import { InputTextModule } from 'primeng/inputtext';
import { SidebarModule } from 'primeng/sidebar';

@Component({
  selector: 'demo-sheet-dialog',
  standalone: true,
  imports: [
    SwipeComponent,
    FormsModule,
    CommonModule,
    SidebarModule,
    ButtonModule,
    DividerModule,
    FieldsetModule,
    InputTextModule,
    CheckboxModule,
  ],
  templateUrl: './sheet-dialog.component.html',
  styleUrl: './sheet-dialog.component.scss',
})
export class SheetDialogComponent {
  sidebarVisible = true;
  checkbox1 = false;
  checkbox2 = false;
  checkbox3 = false;
  textInput1 = '';
  textInput2 = '';
  textInput3 = '';
  textInput4 = '';
}

