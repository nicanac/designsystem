import { Component, Input, OnInit } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { Tag } from '../tag';
import { TagSet } from './tag-set';

@Component({
  selector: 'inf-tag-set-edit',
  standalone: true,
  imports: [TagModule],
  templateUrl: './tag-set-edit.component.html',
  styleUrl: './tag-set-edit.component.scss',
})
export class TagSetEditComponent implements OnInit {
  @Input() tags: Tag[];
  @Input() removable: boolean;

  tagSet: TagSet;

  ngOnInit(): void {
    this.tagSet = new TagSet();
    this.tags?.forEach((tag) => this.addTag(tag));
    if (!this.removable) {
      this.removable = false;
    }
  }

  /**
   * @returns true, if the tag was added to the set, else false.
   */
  addTag(tag: Tag): boolean {
    return this.tagSet.add(tag);
  }

  onRemoveTag(tag: Tag) {
    this.removeTag(tag);
  }

  /**
   * @returns true, if the tag was removed from the set, else false.
  */
  removeTag(tag: Tag) {
    this.tagSet.remove(tag.label);
  }
}

