import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TagSetEditComponent } from './tag-set-edit.component';

describe('TagSetComponent', () => {
  let component: TagSetEditComponent;
  let fixture: ComponentFixture<TagSetEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagSetEditComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TagSetEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
