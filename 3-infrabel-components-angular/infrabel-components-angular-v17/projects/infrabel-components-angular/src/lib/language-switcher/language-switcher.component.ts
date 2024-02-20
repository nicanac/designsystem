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
  @Input() selectedLang: string;
  filteredLangs: Array<Language | string>;

  private _langs: Array<Language | string>;

  get langs() {
    return this._langs;
  }

  // constructor() {
  // }
  @Input() set langs(val: Array<Language | string>) {
    this._langs = val.sort();
  }

  ngOnInit() {
    if (!this.selectedLang) this.selectedLang = 'fr';
    if (!this._langs) this.langs = defaultConfig.languages;

    this.filteredLangs = this.langs.filter((lg) => lg !== this.selectedLang);
  }
  changeLang(e: any) {
    console.log(e);
  }
}
