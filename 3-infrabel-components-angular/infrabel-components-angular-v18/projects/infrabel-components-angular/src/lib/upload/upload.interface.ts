/**
 * The file rename event is used in the upload component when a file name uploaded is renamed.
 */

export interface FileRenameEvent {
  /**
   * The new file name.
   */
  newFileName: string;
  /**
   * The original event.
   */
  originalEvent: Event;
  /**
   * The file.
   */
  file: File;
}

/**
 * The in progress file interface is used by the upload component for a file uploading.
 */
export interface InProgressFile {
  /**
   * The file name.
   */
  name: string;
  /**
   * The file size.
   */
  size: number;
  /**
   * The percentage of loading progress.
   */
  progress: number;
  /**
   * The previous time.
   */
  previousTime: number;
  /**
   * The estimated time remaining.
   */
  estimatedTimeRemaining: string;
  /**
   * True if start loading file, otherwise false.
   */
  start: boolean;
  /**
   * The file being uploaded.
   */
  file?: File;
  /**
   * The file
   */
  fileUploaded?: File;
  /**
   * Data URL for image thumbnail preview (only for image files).
   */
  thumbnailUrl?: string;
}

/**
 * The upload file interface is used by the upload component for a file uploaded.
 */
export interface UploadFile {
  /**
   * Data URL for image thumbnail preview (only for image files).
   */
  thumbnailUrl: string;
  /**
   * The file name.
   */
  name: string;
  /**
   * The file
   */
  fileUploaded: File;
  /**
   * True if the input (the file name) is in read only, false otherwise.
   */
  inputReadonly: boolean;
}

