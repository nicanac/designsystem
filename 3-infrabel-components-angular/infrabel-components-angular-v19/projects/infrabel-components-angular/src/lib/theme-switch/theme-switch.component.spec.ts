import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeSwitchComponent } from './theme-switch.component';
import { ThemeSwitchService } from './theme-switch.service';
import { DOCUMENT } from '@angular/common';
import { of } from 'rxjs';

describe('ThemeSwitchComponent', () => {
  let component: ThemeSwitchComponent;
  let fixture: ComponentFixture<ThemeSwitchComponent>;
  let mockDocument: Document;
  let mockThemeSwitchService: jest.Mocked<ThemeSwitchService>;

  beforeEach(async () => {
    mockDocument = document;
    mockThemeSwitchService = {
      theme$: of('light'),
      setTheme: jest.fn(),
      prevTheme: null,
      setStylesheet: jest.fn(),
    } as unknown as jest.Mocked<ThemeSwitchService>;

    await TestBed.configureTestingModule({
      imports: [ThemeSwitchComponent],
      providers: [
        { provide: ThemeSwitchService, useValue: mockThemeSwitchService },
        { provide: DOCUMENT, useValue: mockDocument },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ThemeSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  afterEach(() => {
    jest.clearAllMocks(); // Clear all mocks to ensure no interference between tests
    fixture.destroy(); // Ensure the fixture is properly destroyed
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with no stylesheet link', () => {
    expect(mockThemeSwitchService.setStylesheet).toHaveBeenCalledWith(null);
  });

  it('should switch theme and update service', () => {
    component.isDarkTheme = true;
    component.switchTheme();
    expect(mockThemeSwitchService.setTheme).toHaveBeenCalledWith('dark');
  });

  it('should add and remove the freeze-animation class', () => {
    // @ts-ignore
    const addClass = jest.spyOn(component.renderer, 'addClass');
    // @ts-ignore
    const removeClass = jest.spyOn(component.renderer, 'removeClass');
    // @ts-ignore
    component.freezeAnimations();
    expect(addClass).toHaveBeenCalledWith(
      mockDocument.body,
      'freeze-animation',
    );
    expect(component['isAnimationFrozen']).toBe(true);
    // @ts-ignore
    component.freezeAnimations(false);
    expect(removeClass).toHaveBeenCalledWith(
      mockDocument.body,
      'freeze-animation',
    );
    expect(component['isAnimationFrozen']).toBe(false);
  });

  it('should set theme correctly', () => {
    const theme = 'dark';
    component['setTheme'](theme);
    expect(component.isDarkTheme).toBe(true);
    expect(mockThemeSwitchService.setTheme).toHaveBeenCalledWith(theme);
  });
});

