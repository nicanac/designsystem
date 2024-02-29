import { Component, ViewChild } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { Tag } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag';
import { TagSetComponent } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag-set.component';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'inf-tag-page',
  standalone: true,
  templateUrl: './tag-page.component.html',
  styleUrl: './tag-page.component.scss',
  imports: [DemoPageTitleComponent, TagModule, TagSetComponent],
})
export class TagPageComponent {
  @ViewChild(TagSetComponent) tagSetComponent: TagSetComponent;

  fruits: Tag[] = [
    new Tag('Apple', 'fa-regular fa-apple-whole'),
    new Tag('Banana', 'fa-regular fa-banana'),
    new Tag('Cherry', 'fa-regular fa-cherries')
  ];

  addFruit(fruit: string) {
    if (!!fruit) {
      this.tagSetComponent.addTag(new Tag(fruit));
    }
  }
}
