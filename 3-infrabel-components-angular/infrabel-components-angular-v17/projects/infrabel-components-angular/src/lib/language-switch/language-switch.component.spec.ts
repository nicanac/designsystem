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
import { LanguageService } from './language.service';
import { Language } from './language.enum';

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
        { provide: LanguageService, use: languageService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LanguageSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  afterEach(async () => {
    window.localStorage.removeItem(StorageKey.LANG);
  });

  it('should have English as default', () => {
    expect(component.selectedLang).toEqual(Language.EN);
  });

  it('should switch to French', async () => {
    component.selectedLang = Language.FR;
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.selectedLang).toEqual(Language.FR);
    // @ts-ignore
    expect(component.translate.currentLang).toEqual(Language.FR);
    // @ts-ignore
    expect(component.document.querySelector('html').lang).toEqual(Language.FR);
  });

  it('should save the selected language in the localStorage', async () => {
    // LocalStorage should have default language saved
    expect(window.localStorage.getItem(StorageKey.LANG)).toBe(Language.EN);
    component.selectedLang = Language.FR;
    // @ts-ignore
    expect(window.localStorage.getItem(StorageKey.LANG)).toBe(Language.FR);
    // @ts-ignore
  });
});
