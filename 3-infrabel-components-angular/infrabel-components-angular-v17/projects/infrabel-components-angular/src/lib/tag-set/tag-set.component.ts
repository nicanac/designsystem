import { Component, Input, OnInit } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { Tag } from './tag';
import { TagSet } from './tag-set';

@Component({
  selector: 'inf-tag-set',
  standalone: true,
  imports: [TagModule],
  templateUrl: './tag-set.component.html',
  styleUrl: './tag-set.component.scss',
})
export class TagSetComponent implements OnInit {
  @Input() tags: Tag[];
  @Input() removable: boolean;

  workingCopyOfTags: TagSet;

  ngOnInit(): void {
    this.workingCopyOfTags = new TagSet();
    this.tags.forEach((tag) => this.addTag(tag));
    if (!this.removable) {
      this.removable = false;
    }
  }

  addTag(tag: Tag) {
    this.workingCopyOfTags.add(tag);
  }

  onRemoveTag(tag: Tag) {
    console.log('Remove ' + tag.label);
    this.removeTag(tag);
  }

  removeTag(tag: Tag) {
    this.workingCopyOfTags.delete(tag);
  }

  onClickTag(tag: Tag) {
    console.log('Clicked on tag ' + tag.label);
  }
}
