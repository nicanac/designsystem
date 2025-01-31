import { Tag } from '../tag';
/**
 * Represents a set of tags.
 */
export class TagSet implements Iterable<Tag> {
  private tags: Tag[];

  constructor(tags?: Tag[]) {
    this.tags = [];
    if (tags) {
      tags.forEach((tag) => this.tags.push(tag));
    }
  }

  /**
   * Adds a tag to the tag set.
   *
   * @param tag - The tag to be added.
   * @returns `true` if the tag was added successfully, `false` if the tag already exists in the tag set.
   */
  add(tag: Tag): boolean {
    if (!this.has(tag.label)) {
      this.tags.push(tag);
      return true;
    }
    return false;
  }

  /**
   * Checks if the tag set has a specific label.
   * @param label - The label to check.
   * @returns `true` if the tag set has the label, `false` otherwise.
   */
  has(label: string): boolean {
    return this.findIndex(label) >= 0;
  }

  /**
   * Removes a tag from the tag set.
   * @param label - The label of the tag to be removed.
   * @returns A boolean indicating whether the tag was successfully removed.
   */
  remove(label: string): boolean {
    const index: number = this.findIndex(label);
    if (index > -1) {
      const existingTag = this.tags[index];
      if (!existingTag.disabled) {
        this.tags.splice(index, 1);
        return true;
      }
    }
    return false;
  }

  /**
   * Returns an array of Tag objects representing the values in the TagSet.
   * @returns {Tag[]} An array of Tag objects.
   */
  values(): Tag[] {
    return [...this.tags];
  }

  /**
   * Finds the index of a tag with the specified label.
   * @param label - The label of the tag to find.
   * @returns The index of the tag if found, otherwise -1.
   */
  findIndex(label: string): number {
    return this.tags.findIndex((existingTag) => existingTag.label === label);
  }

  /**
   * Represents an iterator for the TagSet class.
   */
  [Symbol.iterator](): any {
    let i = 0;
    const tags = this.tags;
    return {
      /**
       * Returns the next value in the iterator.
       * @returns An object with the value and done properties.
       */
      next() {
        if (i < tags.length) {
          return { value: tags[i++], done: false };
        } else {
          return { done: true };
        }
      },
    };
  }
}

