import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { TagModule } from 'primeng/tag';
import { Tag } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag';
import { TagChoice } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-choice/tag-choice';
import { TagSetChoiceComponent } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-choice/tag-set-choice.component';
import { TagSetEditComponent } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-edit/tag-set-edit.component';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { InputTextModule } from 'primeng/inputtext';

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
    ButtonModule,
    InputTextModule,
    ReactiveFormsModule
  ],
})
export class TagPageComponent {
  @ViewChild(TagSetEditComponent) tagSetComponent: TagSetEditComponent;

  disabledCheckBoxChecked = true;
  
  fruitInputValue = '';
  tagSetForm = new FormGroup({
    fruitInput: new FormControl<string>(this.fruitInputValue)
  });

  singleDemo: Tag[] = [
    { label: 'Technician', icon: null, disabled: false },
  ];
  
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
      const added = this.tagSetComponent.addTag({
        label: this.fruitInputValue,
        icon: 'far fa-icons',
      });
      if(added) {
          this.fruitInputValue = '';
      }
    }
  }
}

