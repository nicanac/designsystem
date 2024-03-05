import { Component, ViewChild } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { Tag } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag';
import { TagSetEditComponent } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-edit/tag-set-edit.component';
import { TagSetChoiceComponent } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-choice/tag-set-choice.component';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { TagChoice } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set-choice/tag-choice';

@Component({
    selector: 'inf-tag-page',
    standalone: true,
    templateUrl: './tag-page.component.html',
    styleUrl: './tag-page.component.scss',
    imports: [DemoPageTitleComponent, TagModule, TagSetEditComponent, TagSetChoiceComponent]
})
export class TagPageComponent {
  @ViewChild(TagSetEditComponent) tagSetComponent: TagSetEditComponent;

  fruits: Tag[] = [
    new Tag('Apple', 'fa-regular fa-apple-whole'),
    new Tag('Banana', 'fa-regular fa-banana'),
    new Tag('Cherry', 'fa-regular fa-cherries', true)
  ];

  furniture: TagChoice[] = [
    new TagChoice(new Tag('Armchair'), false),
    new TagChoice(new Tag('Bed', 'fa-regular fa-bed'), false),
    new TagChoice(new Tag('Carpet', 'fa-regular fa-rug'), false),
    new TagChoice(new Tag('Chair'), true),
    new TagChoice(new Tag('Cupboard'), false),
    new TagChoice(new Tag('Lamp'), true),
    new TagChoice(new Tag('Table', 'fa-regular fa-table-picnic', true), false),
    new TagChoice(new Tag('Workbench', '', true), true)
  ];

  addFruit(fruit: string) {
    if (!!fruit) {
      this.tagSetComponent.addTag(new Tag(fruit));
    }
  }
}
