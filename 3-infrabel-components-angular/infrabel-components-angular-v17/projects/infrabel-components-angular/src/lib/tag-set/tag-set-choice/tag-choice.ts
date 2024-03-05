import { Tag } from '../tag';

export class TagChoice extends Tag {
  selected: boolean;

  constructor(tag: Tag, selected: boolean) {
    super(tag.label, tag.iconClass, tag.disabled);
    this.selected = selected;
  }
}
