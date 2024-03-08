import { Tag } from '../tag';

export class TagSet implements Iterable<Tag> {
  private tags: Tag[];

  constructor(tags?: Tag[]) {
    this.tags = [];
    if(tags) {
      tags.forEach(tag => this.tags.push(tag));
    }
  }

  add(tag: Tag): void {
    if (!this.has(tag.label)) {
      this.tags.push(tag);
    }
  }

  has(label: string): boolean {
    return this.findIndex(label) >= 0;
  }

  delete(label: string) {
    const index: number = this.findIndex(label);
    if (index > -1) {
      const existingTag = this.tags[index];
      if (!existingTag.disabled) {
        this.tags.splice(index, 1);
      }
    }
  }

  values(): Tag[] {
    return [...this.tags];
  }

  findIndex(label: string): number {
    return this.tags.findIndex((existingTag) => existingTag.label === label);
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

