import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PThemeSwitchComponent } from './p-theme-switch.component';

describe('PThemeSwitchComponent', () => {
  let component: PThemeSwitchComponent;
  let fixture: ComponentFixture<PThemeSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PThemeSwitchComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PThemeSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
