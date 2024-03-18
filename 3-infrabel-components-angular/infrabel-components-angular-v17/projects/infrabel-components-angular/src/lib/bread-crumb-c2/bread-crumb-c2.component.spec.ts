import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadCrumbC2Component } from './bread-crumb-c2.component';

describe('BreadCrumbC2Component', () => {
  let component: BreadCrumbC2Component;
  let fixture: ComponentFixture<BreadCrumbC2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadCrumbC2Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BreadCrumbC2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
