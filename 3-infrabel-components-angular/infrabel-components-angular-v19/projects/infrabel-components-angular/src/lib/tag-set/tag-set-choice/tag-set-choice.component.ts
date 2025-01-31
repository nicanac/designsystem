import { Component, Input } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { TagChoice } from './tag-choice';

/**
 * Represents a component for displaying a set of tag choices.
 * <example-url>https://tst-example.infrabel.be/designsystemng/tag</example-url>
 */
@Component({
  selector: 'inf-tag-set-choice',
  standalone: true,
  imports: [TagModule],
  templateUrl: './tag-set-choice.component.html',
  styleUrl: './tag-set-choice.component.scss',
})
export class TagSetChoiceComponent {
  /**
   * The array of tag choices to be displayed.
   */
  @Input() tags: TagChoice[];

  /**
   * Handles the keydown event for a tag choice.
   * @param event - The keyboard event.
   * @param tag - The tag choice.
   */
  onKeyDown(event: KeyboardEvent, tag: TagChoice): void {
    console.log('Keydown ' + event.key);
    if (event.key === ' ') {
      event.preventDefault();
      this.toggleTag(tag);
    }
  }

  /**
   * Handles the click event for a tag choice.
   * @param tag - The tag choice.
   */
  onClickTag(tag: TagChoice): void {
    this.toggleTag(tag);
  }

  /**
   * Toggles the selection state of a tag choice.
   * @param tag - The tag choice.
   */
  private toggleTag(tag: TagChoice): void {
    if (!tag.disabled) {
      tag.selected = !tag.selected;
    }
  }
}
