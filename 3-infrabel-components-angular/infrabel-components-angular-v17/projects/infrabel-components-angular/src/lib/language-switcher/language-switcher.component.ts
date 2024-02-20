import { CommonModule } from '@angular/common';
import { DropdownModule } from 'primeng/dropdown';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface LanguageOption {
  label: string;
  value: string;
}

export enum Language {
  EN = 'en',
  FR = 'fr',
  NL = 'nl',
}

interface AppLanguages {
  languages: Array<Language | string>;
  defaultLanguage: Language | string;
}

export const defaultConfig: AppLanguages = {
  languages: [Language.FR, Language.NL, Language.EN],
  defaultLanguage: Language.EN,
};

@Component({
  selector: 'inf-language-switcher',
  standalone: true,
  imports: [DropdownModule, CommonModule, FormsModule],
  templateUrl: './language-switcher.component.html',
  styleUrl: './language-switcher.component.scss',
})
export class LanguageSwitcherComponent implements OnInit {
  // @Output() change
  @Input() selectedLang: LanguageOption;
  filteredLangs: Array<LanguageOption>;

  private _langs: Array<LanguageOption>;

  get langs() {
    return this._langs;
  }

  // constructor() {
  // }
  @Input() set langs(val: Array<LanguageOption>) {
    this._langs = val.sort();
  }

  ngOnInit() {
    if (!this.selectedLang)
      this.selectedLang = {
        label: Language.EN,
        value: Language.EN,
      };
    if (!this._langs)
      this.langs = defaultConfig.languages.sort().map((lg) => ({
        label: lg,
        value: lg,
      }));

    this.filteredLangs = this.langs.filter((lg) => lg !== this.selectedLang);
  }
  changeLang(e: any) {}
}
