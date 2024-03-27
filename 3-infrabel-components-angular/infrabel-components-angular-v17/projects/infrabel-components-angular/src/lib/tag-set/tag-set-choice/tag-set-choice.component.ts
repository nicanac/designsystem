import { Component, Input } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { TagChoice } from './tag-choice';

@Component({
  selector: 'inf-tag-set-choice',
  standalone: true,
  imports: [TagModule],
  templateUrl: './tag-set-choice.component.html',
  styleUrl: './tag-set-choice.component.scss',
})
export class TagSetChoiceComponent {
  @Input() tags: TagChoice[];

  onKeyDown(event: KeyboardEvent, tag: TagChoice) {
    console.log('Keydown ' + event.key);
    if (event.key === ' ') {
      event.preventDefault();
      this.toggleTag(tag);
    }
  }

  onClickTag(tag: TagChoice) {
    this.toggleTag(tag);
  }

  private toggleTag(tag: TagChoice) {
    if (!tag.disabled) {
      tag.selected = !tag.selected;
    }
  }
}

