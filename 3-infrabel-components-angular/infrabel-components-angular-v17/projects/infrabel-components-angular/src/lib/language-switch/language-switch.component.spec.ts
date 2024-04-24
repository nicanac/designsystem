import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LanguageSwitchComponent } from './language-switch.component';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from '@ngx-translate/core';
import { DropdownModule } from 'primeng/dropdown';
import { StorageKey } from '../storage-key.enum';
import { runOnPushChangeDetection } from '../theme-switch/theme-switch.component.spec';
import { LanguageService } from './language.service';

describe('LanguageSwitchComponent', () => {
  let component: LanguageSwitchComponent;
  let fixture: ComponentFixture<LanguageSwitchComponent>;
  let languageService: LanguageService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LanguageSwitchComponent,
        DropdownModule,
        NgClass,
        FormsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        TranslateService,
        { provide: LanguageService, use: languageService}
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LanguageSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should have English as default', () => {
    expect(component.selectedLang).toEqual('en');
  });

  it('should switch to French', async () => {
    component.selectedLang = 'fr';
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.selectedLang).toEqual('fr');
    // @ts-ignore
    expect(component.translate.currentLang).toEqual('fr');
    // @ts-ignore
    expect(component.document.querySelector('html').lang).toEqual('fr');
  });

  it('should save the selected language in the localStorage', async () => {
    // LocalStorage should have default language saved
    expect(window.localStorage.getItem(StorageKey.LANG)).toBe('en');
    component.selectedLang = 'fr';
    // @ts-ignore
    expect(window.localStorage.getItem(StorageKey.LANG)).toBe('fr');
    // @ts-ignore
  });
});
