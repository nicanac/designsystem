/**
 * @fileoverview This file defines the `TagSetEditComponent` which is a component for editing a tag set in an Angular application. It utilizes the PrimeNG TagModule for tag-related operations.
 */

import { Component, Input, OnInit } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { Tag } from '../tag';
import { TagSet } from './tag-set';

/**
 * @component
 * @selector inf-tag-set-edit
 * @standalone
 * @imports TagModule
 * @templateUrl ./tag-set-edit.component.html
 * @styleUrl ./tag-set-edit.component.scss
 *
 * <example-url>https://tst-example.infrabel.be/designsystemng/tag</example-url>
 *
 * Represents a component for editing a set of tags. It allows adding and removing tags from a tag set.
 *
 * @property {Tag[]} tags - The list of tags in the tag set. Decorated as an input property to allow data binding.
 * @property {boolean} removable - Indicates whether tags are removable or not. Decorated as an input property to allow configuration.
 * @property {TagSet} tagSet - The tag set being edited. It is initialized in the `ngOnInit` lifecycle hook.
 */
@Component({
  selector: 'inf-tag-set-edit',
  standalone: true,
  imports: [TagModule],
  templateUrl: './tag-set-edit.component.html',
  styleUrl: './tag-set-edit.component.scss',
})
export class TagSetEditComponent implements OnInit {
  /**
   * The array of tags to be displayed and edited.
   */
  @Input() tags: Tag[];
  /**
   * Indicates whether the tag is removable or not.
   */
  @Input() removable: boolean;
  /**
   * Represents a tag set.
   */
  tagSet: TagSet;

  /**
   * Initializes the component by creating a new `TagSet` instance and populating it with tags if any are provided.
   * It also ensures the `removable` property is set to false if not explicitly specified.
   */
  ngOnInit(): void {
    this.tagSet = new TagSet();
    this.tags?.forEach((tag) => this.addTag(tag));
    if (!this.removable) {
      this.removable = false;
    }
  }

  /**
   * Adds a tag to the tag set.
   * @param {Tag} tag - The tag to be added.
   * @returns {boolean} true if the tag was added to the set, false otherwise.
   */
  addTag(tag: Tag): boolean {
    return this.tagSet.add(tag);
  }
  /**
   * remove a tag to the tag set.
   * @param {Tag} tag - The tag to be added.otherwise.
   */
  onRemoveTag(tag: Tag) {
    this.removeTag(tag);
  }
  /**
   * Removes a tag from the tag set.
   * @param {Tag} tag - The tag to be removed.
   * @returns {void}
   */
  removeTag(tag: Tag): void {
    this.tagSet.remove(tag.label);
  }
}

