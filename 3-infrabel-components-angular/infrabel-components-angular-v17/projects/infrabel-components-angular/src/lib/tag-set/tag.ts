/**
 * Represents a tag.
 */
export interface Tag {
  /**
   * The label of the tag.
   */
  label: string;

  /**
   * The URL of the tag.
   */
  url?: string;

  /**
   * The router link of the tag.
   */
  routerLink?: string;

  /**
   * The icon of the tag.
   */
  icon?: string;

  /**
   * Specifies whether the tag is disabled or not.
   */
  disabled?: boolean;
}

