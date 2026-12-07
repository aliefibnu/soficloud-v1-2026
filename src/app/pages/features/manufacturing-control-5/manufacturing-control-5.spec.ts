import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { ManufacturingControl5 } from './manufacturing-control-5';

describe('ManufacturingControl5', () => {
  let component: ManufacturingControl5;
  let fixture: ComponentFixture<ManufacturingControl5>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [ManufacturingControl5],
      providers: [provideRouter([]), provideTranslateService({ fallbackLang: 'en', lang: 'en' })],
    }).compileComponents();

    fixture = TestBed.createComponent(ManufacturingControl5);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    scrollToSpy.mockRestore();
  });

  it('should create the page shell', () => {
    expect(component).toBeTruthy();
  });

  it('should render the manufacturing hero and section component slots in page order', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const components = Array.from(compiled.querySelector('div')?.children ?? []).map((element) =>
      element.tagName.toLowerCase(),
    );

    expect(components).toEqual([
      'app-manufacturing-control-5-hero',
      'app-manufacturing-comp-1',
      'app-manufacturing-comp-2',
      'app-manufacturing-control-5-subfooter',
    ]);
    expect(compiled.querySelector('app-manufacturing-control-5-hero')).toBeTruthy();
    expect(compiled.querySelector('app-manufacturing-comp-1')).toBeTruthy();
    expect(compiled.querySelector('app-manufacturing-comp-2')).toBeTruthy();
    expect(compiled.querySelector('app-manufacturing-control-5-subfooter')).toBeTruthy();
  });

  it('should scroll to the top on initialization in the browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
