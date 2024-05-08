import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ThemeSwitchService {
  public themeChanged$ = new Subject<boolean>();
}
