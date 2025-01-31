import { Tag } from '../tag';

/**
 * Represents a choice for a tag.
 */
export interface TagChoice extends Tag {
  /** Determines if the tag is selected */
  selected?: boolean;
}

