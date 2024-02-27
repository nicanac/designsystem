import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { TriStateCheckboxModule } from 'primeng/tristatecheckbox';
import { PageTitleComponent } from '../../page-title/page-title.component';

@Component({
  selector: 'demo-checkbox-3-state',
  standalone: true,
  imports: [
    TriStateCheckboxModule,
    FormsModule,
    CheckboxModule,
    PageTitleComponent,
  ],
  templateUrl: './checkbox-3-state.component.html',
  styleUrl: './checkbox-3-state.component.scss',
})
export class Checkbox3StateComponent {
  firstPartiallyCheckboxChecked = false;
  secondPartiallyCheckboxChecked = true;
  thirdPartiallyCheckboxChecked = false;
  fourthPartiallyCheckboxChecked = true;
  fifthPartiallyCheckboxChecked: boolean = null;

  firstListPartiallyCheckboxChecked = true;
  secondListPartiallyCheckboxChecked = false;
  thirdListPartiallyCheckboxChecked: boolean = null;
}

