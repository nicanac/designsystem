import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LanguageSwitchComponent } from './language-switch.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from '@ngx-translate/core';
import { DropdownModule } from 'primeng/dropdown';

describe('LanguageSwitchComponent', () => {
  let component: LanguageSwitchComponent;
  let fixture: ComponentFixture<LanguageSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LanguageSwitchComponent,
        DropdownModule,
        CommonModule,
        FormsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(LanguageSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);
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
});
