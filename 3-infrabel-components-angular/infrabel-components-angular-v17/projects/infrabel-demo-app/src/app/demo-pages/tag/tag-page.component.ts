import { Component, ViewChild } from '@angular/core';
import { CheckboxModule } from 'primeng/checkbox';
import { TagModule } from 'primeng/tag';
import { Tag } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag';
import { TagChoice } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-choice/tag-choice';
import { TagSetChoiceComponent } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-choice/tag-set-choice.component';
import { TagSetEditComponent } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-edit/tag-set-edit.component';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';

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
    FormsModule
  ],
})
export class TagPageComponent {
  @ViewChild(TagSetEditComponent) tagSetComponent: TagSetEditComponent;

  disabledCheckBoxChecked = true;

  fruits: Tag[] = [
    { label: 'Apple', iconClass: null, disabled: false },
    { label: 'Banana', iconClass: null, disabled: true },
    { label: 'Cherry', iconClass: 'far fa-icons', disabled: false },
    { label: 'Strawberry', iconClass: 'far fa-icons', disabled: true },
  ];

  furniture: TagChoice[] = [
    { label: 'Armchair', iconClass: null, selected: false, disabled: false },
    { label: 'Bed', iconClass: null, selected: false, disabled: true },
    { label: 'Carpet', iconClass: null, selected: true, disabled: false },
    { label: 'Chair', iconClass: null, selected: true, disabled: true },
    {
      label: 'Desk',
      iconClass: 'far fa-icons',
      selected: false,
      disabled: false,
    },
    {
      label: 'Lamp',
      iconClass: 'far fa-icons',
      selected: false,
      disabled: true,
    },
    {
      label: 'Mirror',
      iconClass: 'far fa-icons',
      selected: true,
      disabled: false,
    },
    {
      label: 'Workbench',
      iconClass: 'far fa-icons',
      selected: true,
      disabled: true,
    },
  ];

  addFruit(fruit: string, iconClass: string, disabled: boolean) {
    if (!!fruit) {
      this.tagSetComponent.addTag({
        label: fruit,
        iconClass: iconClass,
        disabled: disabled,
      });
    }
  }
}

