import { Injectable } from '@angular/core';
export enum StorageKey {
  SESSION_CONFIGURATION = 'configuration',
}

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
  private storageKey = 'configuration';
  constructor() {
    this.environment = JSON.parse(
      sessionStorage.getItem(this.storageKey),
    ) as any;
  }

  get envName(): Environment {
    return <Environment>this.environment.envName;
  }
}
