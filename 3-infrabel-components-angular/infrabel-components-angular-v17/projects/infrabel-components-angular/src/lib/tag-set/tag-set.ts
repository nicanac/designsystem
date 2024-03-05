import { Tag } from './tag';

export class TagSet implements Iterable<Tag> {
  private tags: Tag[] = [];

  add(tag: Tag): void {
    if (!this.has(tag)) {
      this.tags.push(tag);
    }
  }

  has(tag: Tag): boolean {
    return this.findIndex(tag) >= 0;
  }

  delete(tag: Tag) {
    if (!tag.disabled) {
      const index: number = this.findIndex(tag);
      if (index > -1) {
        this.tags.splice(index, 1);
      }
    }
  }

  values(): Tag[] {
    return [...this.tags];
  }

  findIndex(tag: Tag): number {
    return this.tags.findIndex((existingTag) => existingTag.equals(tag));
  }

  [Symbol.iterator](): any {
    let i = 0;
    const tags = this.tags;
    return {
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

