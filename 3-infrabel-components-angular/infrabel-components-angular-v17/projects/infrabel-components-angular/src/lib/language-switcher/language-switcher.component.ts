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
  languages: Array<LanguageOption>;
  defaultLanguage: Language | string;
}

export const defaultConfig: AppLanguages = {
  languages: [
    { label: 'English', value: Language.EN },
    { label: 'Français', value: Language.FR },
    { label: 'Nederlands', value: Language.NL },
  ],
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

  private _langs: Array<LanguageOption>;

  get langs() {
    return this._langs;
  }

  // constructor() {
  // }
  @Input() set langs(val: Array<LanguageOption>) {
    this._langs = val.sort((a, b) =>
      a.label < b.label ? -1 : a.label > b.label ? 1 : 0,
    );
  }

  ngOnInit() {
    if (!this.selectedLang) this.selectedLang = 'fr';
    if (!this._langs) this.langs = defaultConfig.languages;
  }
  changeLang(e: any) {
    console.log(e);
  }
}
