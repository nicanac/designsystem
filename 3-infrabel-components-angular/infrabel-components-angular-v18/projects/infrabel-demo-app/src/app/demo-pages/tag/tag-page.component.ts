import { Component, ViewChild } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Button } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import {
  Tag,
  TagChoice,
  TagSetChoiceComponent,
  TagSetEditComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'inf-tag-page',
  standalone: true,
  templateUrl: './tag-page.component.html',
  styleUrl: './tag-page.component.scss',
  imports: [
    DemoPageTitleComponent,
    TagModule,
    TagSetEditComponent,
    TagSetChoiceComponent,
    CheckboxModule,
    FormsModule,
    Button,
    InputTextModule,
    ReactiveFormsModule,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
})
export class TagPageComponent {
  @ViewChild('tagSetFruits') tagSetFruits: TagSetEditComponent;

  disabledCheckBoxChecked = true;

  fruitInputValue = '';
  tagSetForm = new FormGroup({
    fruitInput: new FormControl<string>(this.fruitInputValue),
  });

  singleDemo: Tag[] = [{ label: 'Technician', icon: null, disabled: false }];

  fruits: Tag[] = [
    { label: 'Apple', icon: null, disabled: false },
    { label: 'Banana', icon: null, disabled: true },
    { label: 'Cherry', icon: 'far fa-icons', disabled: false },
    { label: 'Strawberry', icon: 'far fa-icons', disabled: false },
  ];

  furniture: TagChoice[] = [
    { label: 'Armchair', icon: null, selected: false, disabled: false },
    { label: 'Bed', icon: null, selected: false, disabled: false },
    { label: 'Carpet', icon: null, selected: false, disabled: false },
    { label: 'Chair', icon: null, selected: false, disabled: false },
    {
      label: 'Desk',
      icon: 'far fa-icons',
      selected: false,
      disabled: false,
    },
    {
      label: 'Lamp',
      icon: 'far fa-icons',
      selected: false,
      disabled: false,
    },
    {
      label: 'Mirror',
      icon: 'far fa-icons',
      selected: false,
      disabled: true,
    },
    {
      label: 'Workbench',
      icon: 'far fa-icons',
      selected: true,
      disabled: true,
    },
  ];

  onAddFruit() {
    this.addFruit();
  }

  private addFruit() {
    if (!!this.fruitInputValue) {
      const added = this.tagSetFruits.addTag({
        label: this.fruitInputValue,
        icon: 'far fa-icons',
      });
      if (added) {
        this.fruitInputValue = '';
      }
    }
  }
}

