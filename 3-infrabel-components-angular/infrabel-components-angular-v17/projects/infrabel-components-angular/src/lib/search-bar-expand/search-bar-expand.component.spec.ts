import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchBarExpandComponent } from './search-bar-expand.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('SearchBarExpandComponent', () => {
  let component: SearchBarExpandComponent;
  let fixture: ComponentFixture<SearchBarExpandComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarExpandComponent, TranslateModule.forRoot()],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarExpandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
