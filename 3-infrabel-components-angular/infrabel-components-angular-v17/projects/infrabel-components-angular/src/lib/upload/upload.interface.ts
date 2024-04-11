export interface FileRenameEvent {
  newFileName: string;
  originalEvent: Event;
  file: File;
}

export interface InProgressFile {
  name: string;
  size: number;
  progress: number;
  previousTime: number;
  estimatedTimeRemaining: string;
  start: boolean;
}

export interface UploadFile {
  name: string;
  fileUploaded: File;
  inputReadonly: boolean;
}
