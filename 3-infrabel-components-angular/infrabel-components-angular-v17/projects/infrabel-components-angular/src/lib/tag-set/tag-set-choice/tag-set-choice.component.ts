import { Component, Input } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { Tag } from '../tag';
import { TagChoice } from './tag-choice';

@Component({
  selector: 'inf-tag-set-choice',
  standalone: true,
  imports: [TagModule],
  templateUrl: './tag-set-choice.component.html',
  styleUrl: './tag-set-choice.component.scss'
})
export class TagSetChoiceComponent {
  @Input() tags: TagChoice[];

  onClickTag(tag: TagChoice) {
    console.log('Disabled? ' + tag.disabled);
    if(!tag.disabled) {
      tag.selected = !tag.selected;
      console.log('Clicked on tag ' + tag.label + '. Is now selected? ' + tag.selected);
    } else {
      console.log('Could not toggle disabled tag ' + tag.label + '. Is now selected? ' + tag.selected);
    }
  }

}
