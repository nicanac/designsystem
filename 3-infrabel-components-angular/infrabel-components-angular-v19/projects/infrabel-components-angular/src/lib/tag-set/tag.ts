/**
 * Represents a tag.
 */
export interface Tag {
  /** Label of the tag */
  label: string;
  /** URL of the tag (optional) */
  url?: string;
  /** Routerlink of the tag (optional) */
  routerLink?: string;
  /** Icon of the tag (optional) */
  icon?: string;
  /**
   * Specifies whether the tag is disabled or not (optional).
   */
  disabled?: boolean;
}

