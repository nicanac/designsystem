import { Injectable } from '@angular/core';
import { StorageKey } from '@infrabel/infrabel-components-angular';

export enum Environment {
  DEV = 'DEV',
  INT = 'INT',
  DEG = 'DEG',
  BLD = 'BLD',
  TST = 'TST',
  ACC = 'ACC',
  PRE = 'PRE',
  EVA = 'EVA',
  EDU = 'EDU',
  PRD = 'PRD',
}

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  private environment: any;
  constructor() {
    this.environment = JSON.parse(
      <string>sessionStorage.getItem(StorageKey.CONFIGURATION),
    ) as any;
  }

  get envName(): Environment {
    return <Environment>this.environment?.envName;
  }
  get appVersion(): number {
    return this.environment?.appVersion;
  }
}
