import { Component, Input, OnInit } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { Tag } from '../tag';
import { TagSet } from '../tag-set';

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
    console.log('Try to remove ' + tag.label);
    this.removeTag(tag);
  }

  removeTag(tag: Tag) {
    this.workingCopyOfTags.delete(tag);
  }

  onClickTag(tag: Tag) {
    if(!tag.disabled) {
      console.log('Clicked on tag ' + tag.label);
    } else {
      console.log('Clicked on disabled tag ' + tag.label + '. Ignore!');
    }
  }
}

