import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LanguageSwitchComponent } from './language-switch.component';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DropdownModule } from 'primeng/dropdown';
import { StorageKey } from '../storage-key.enum';
import { LanguageService } from './language.service';
import { Language } from './language.enum';
import { getTranslocoModule } from '../test-utils';

describe('LanguageSwitchComponent', () => {
  let component: LanguageSwitchComponent;
  let fixture: ComponentFixture<LanguageSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LanguageSwitchComponent,
        DropdownModule,
        NgClass,
        FormsModule,

        getTranslocoModule(),
      ],
      providers: [LanguageService],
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
    expect(component.translocoService.getActiveLang()).toEqual(Language.FR);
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
