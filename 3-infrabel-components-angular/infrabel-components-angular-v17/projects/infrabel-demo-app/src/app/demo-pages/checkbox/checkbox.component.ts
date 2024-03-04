import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { TriStateCheckboxModule } from 'primeng/tristatecheckbox';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-checkbox',
  standalone: true,
  imports: [
    TriStateCheckboxModule,
    FormsModule,
    CheckboxModule,
    DemoPageTitleComponent,
  ],
  templateUrl: './checkbox.component.html',
  styleUrl: './checkbox.component.scss',
})
export class CheckboxComponent {
  firstSimpleCheckboxChecked = true;
  secondSimpleCheckboxChecked = true;
  thirdSimpleCheckboxChecked = true;
  fourthSimpleCheckboxChecked = false;

  firstListSimpleCheckboxChecked = true;
  secondListSimpleCheckboxChecked = false;
  thirdListSimpleCheckboxChecked = true;
}

