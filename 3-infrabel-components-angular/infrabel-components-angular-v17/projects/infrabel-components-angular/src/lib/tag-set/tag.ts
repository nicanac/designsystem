export class Tag {
  iconClass: string | null;
  label: string;
  disabled: boolean;

  constructor(label: string, iconClass?: string, disabled: boolean = false) {
    this.label = label;
    this.iconClass = iconClass;
    this.disabled = disabled;
  }

  equals(another: Tag): boolean {
    return this.label === another.label;
  }
}
