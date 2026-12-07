import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { ManufacturingSubpage5 } from './manufacturing-subpage-5';

describe('ManufacturingSubpage5', () => {
  let component: ManufacturingSubpage5;
  let fixture: ComponentFixture<ManufacturingSubpage5>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [ManufacturingSubpage5],
      providers: [provideTranslateService({ fallbackLang: 'id', lang: 'id' })],
    }).compileComponents();

    fixture = TestBed.createComponent(ManufacturingSubpage5);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    scrollToSpy.mockRestore();
  });

  it('should create the subpage shell', () => {
    expect(component).toBeTruthy();
  });

  it('should render manufacture-subcomp-1 inside the page wrapper', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('app-manufacture-subcomp-1 section#manufacture-subcomp-1');

    expect(compiled.querySelector('app-manufacture-subcomp-1')).toBeTruthy();
    expect(section?.classList.contains('manufacture-subcomp-1-section')).toBe(true);
  });

  it('should scroll to the top on initialization in the browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
