import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { SalesSubpage2 } from './sales-subpage-2';

describe('SalesSubpage2', () => {
  let component: SalesSubpage2;
  let fixture: ComponentFixture<SalesSubpage2>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [SalesSubpage2],
      providers: [
        provideRouter([{ path: 'fitur/manajemen-penjualan/lanjutan', component: SalesSubpage2 }]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/fitur/manajemen-penjualan/lanjutan');

    fixture = TestBed.createComponent(SalesSubpage2);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    scrollToSpy.mockRestore();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render gradient band (app-one-order + app-one-sales-order), app-from-shortcomings, and app-subfooter in order', () => {
    expect(fixture.debugElement.query(By.css('app-one-order'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('app-one-sales-order'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('app-from-shortcomings'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('app-subfooter'))).toBeTruthy();

    expect(fixture.debugElement.query(By.css('#one-order'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#one-sales-order'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#from-shortcomings'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#subfooter'))).toBeTruthy();

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).querySelector('div')?.children ?? [],
    ).map((el) => el.tagName.toLowerCase());
    expect(children).toEqual(['div', 'app-from-shortcomings', 'app-subfooter']);

    const gradientBand = fixture.debugElement.query(By.css('[data-gradient-band]'));
    expect(gradientBand).toBeTruthy();
    expect(gradientBand.nativeElement.classList.contains('sales-gradient-band')).toBe(true);

    const bandChildren = Array.from(
      (gradientBand.nativeElement as HTMLElement).children,
    ).map((el) => el.tagName.toLowerCase());
    expect(bandChildren).toEqual(['app-one-order', 'app-one-sales-order']);
  });

  it('should scroll to top (0, 0) on initialization in browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });

  it('should apply calibrated scroll-margin-top classes on the first section without a hero', () => {
    const oneOrderSection = fixture.debugElement.query(By.css('section#one-order'))
      ?.nativeElement as HTMLElement;
    expect(oneOrderSection).toBeTruthy();
    for (const cls of ['scroll-mt-10', 'sm:scroll-mt-12', 'lg:scroll-mt-10']) {
      expect(oneOrderSection.classList.contains(cls)).toBe(true);
    }
  });

  it('should apply consistent --section-padding vertical rhythm classes across all four sections', () => {
    const expectedSpacing: ReadonlyArray<{
      selector: string;
      classes: readonly string[];
    }> = [
      {
        selector: 'section#one-order',
        classes: ['pt-12', 'sm:pt-16', 'lg:pt-18', 'short:pt-12', 'pb-section', 'short:pb-8'],
      },
      {
        selector: 'section#one-sales-order',
        classes: ['py-section', 'short:py-8'],
      },
      {
        selector: 'section#from-shortcomings',
        classes: ['py-section', 'short:py-8'],
      },
      {
        selector: 'section#subfooter',
        classes: ['pt-section', 'short:pt-8', 'pb-16', 'sm:pb-20', 'lg:pb-24'],
      },
    ];

    for (const { selector, classes } of expectedSpacing) {
      const sectionEl = fixture.debugElement.query(By.css(selector))?.nativeElement as HTMLElement;
      expect(sectionEl).toBeTruthy();
      for (const cls of classes) {
        expect(sectionEl.classList.contains(cls)).toBe(true);
      }
    }
  });
});
