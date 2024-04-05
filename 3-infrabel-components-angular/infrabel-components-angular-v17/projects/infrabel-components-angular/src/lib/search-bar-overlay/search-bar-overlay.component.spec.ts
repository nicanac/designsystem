import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchBarOverlayComponent } from './search-bar-overlay.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('SearchBarOverlayComponent', () => {
  let component: SearchBarOverlayComponent;
  let fixture: ComponentFixture<SearchBarOverlayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarOverlayComponent, TranslateModule.forRoot()],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarOverlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
