export class Tag {
  iconClass: string | null;
  label: string;

  constructor(label: string, iconClass?: string) {
    this.label = label;
    this.iconClass = iconClass;
  }

  equals(another: Tag): boolean {
    return this.label === another.label;
  }
}
