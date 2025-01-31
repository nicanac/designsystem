/**
 * Represents the data model for an error page.
 */
export interface ErrorDataModel {
  /** Title of data model (optional) */
  title?: string;
  /** imageTop of data model (optional) */
  imageTop?: string;
  /** imageBottom of data model (optional) */
  imageBottom?: string;
  /** image of data model (optional) */
  image?: string;
  /** TisubTitlele of data model (optional) */
  subTitle?: string;
  /** text of data model (optional) */
  text?: string;
  /** showButton of data model (optional) */
  showButton: boolean;
  /** buttonText of data model (optional) */
  buttonText?: string;
  /** buttonLink of data model (optional) */
  buttonLink?: string;
}
