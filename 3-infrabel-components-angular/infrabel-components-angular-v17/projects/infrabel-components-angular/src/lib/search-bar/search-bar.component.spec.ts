import { ComponentFixture, TestBed } from '@angular/core/testing';

import { By } from '@angular/platform-browser';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SearchBarComponent } from './search-bar.component';

describe('SearchBarComponent', () => {
  let component: SearchBarComponent;
  let fixture: ComponentFixture<SearchBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarComponent, TranslateModule.forRoot()],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add p-autocomplete by default', () => {
    const autoComplete = fixture.debugElement.query(By.css('p-autocomplete'));

    expect(autoComplete).toBeTruthy();
  });

  it('should throw exception when datafilter is undefined', () => {
    const f = () => component.toggle(undefined);

    expect(() => f()).toThrow(
      'Please add dataToFilter attribute, or choose a different type.',
    );
  });

  it('should emit onSelect on KeyUp Enter', () => {
    component.dataToFilter = [];
    const keyUpSpy = jest.spyOn(component, 'keyUp');
    const onSelectEmitterSpy = jest.spyOn(component.onSelect, 'emit');

    const inputElement = fixture.debugElement.query(
      By.css('p-autocomplete input'),
    );

    const evt = new KeyboardEvent('keyup', { key: 'Enter' });
    inputElement.nativeElement.value = 'v';
    inputElement.nativeElement.dispatchEvent(evt);

    expect(keyUpSpy).toHaveBeenCalled();
    expect(onSelectEmitterSpy).toHaveBeenCalledWith();
  });
});
