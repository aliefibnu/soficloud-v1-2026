import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { FinancialSubpage1 } from './financial-subpage-1';

describe('FinancialSubpage1', () => {
  let component: FinancialSubpage1;
  let fixture: ComponentFixture<FinancialSubpage1>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [FinancialSubpage1],
      providers: [
        provideRouter([
          { path: 'fitur/manajemen-keuangan/lanjutan', component: FinancialSubpage1 },
        ]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/fitur/manajemen-keuangan/lanjutan');

    fixture = TestBed.createComponent(FinancialSubpage1);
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

  it('should render gradient band (app-expense-and-advance + app-real-dashboard), app-integration, and app-subfooter in order', () => {
    const expenseAndAdvanceEl = fixture.debugElement.query(By.css('app-expense-and-advance'));
    const realDashboardEl = fixture.debugElement.query(By.css('app-real-dashboard'));
    const integrationEl = fixture.debugElement.query(By.css('app-integration'));
    const subfooterEl = fixture.debugElement.query(By.css('app-subfooter'));
    expect(expenseAndAdvanceEl).toBeTruthy();
    expect(realDashboardEl).toBeTruthy();
    expect(integrationEl).toBeTruthy();
    expect(subfooterEl).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#expense-advance'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#reporting'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#integration'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#subfooter'))).toBeTruthy();

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).querySelector('div')?.children ?? [],
    ).map((el) => el.tagName.toLowerCase());
    expect(children).toEqual(['div', 'app-integration', 'app-subfooter']);

    const gradientBand = fixture.debugElement.query(By.css('[data-gradient-band]'));
    expect(gradientBand).toBeTruthy();
    expect(gradientBand.nativeElement.classList.contains('financial-gradient-band')).toBe(true);

    const bandChildren = Array.from(
      (gradientBand.nativeElement as HTMLElement).children,
    ).map((el) => el.tagName.toLowerCase());
    expect(bandChildren).toEqual(['app-expense-and-advance', 'app-real-dashboard', 'svg']);

    const bottomWave = gradientBand.query(By.css('svg[data-bottom-wave]'));
    expect(bottomWave).toBeTruthy();
    expect(bottomWave.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(bottomWave.query(By.css('path'))?.nativeElement.getAttribute('fill')).toBe('#ffffff');
    expect(
      fixture.debugElement
        .query(By.css('app-integration section#integration'))
        .nativeElement.classList.contains('bg-transparent'),
    ).toBe(true);
  });

  it('should scroll to top (0, 0) on initialization in browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });

  it('should apply calibrated scroll-margin-top classes across the three sections accounting for global html scroll-padding-top', () => {
    const expectedScrollMargins: ReadonlyArray<{
      selector: string;
      classes: readonly string[];
    }> = [
      {
        selector: 'section#expense-advance',
        classes: ['scroll-mt-10', 'sm:scroll-mt-12', 'lg:scroll-mt-10'],
      },
      {
        selector: 'section#reporting',
        classes: ['scroll-mt-12', 'sm:scroll-mt-14', 'lg:scroll-mt-12'],
      },
      {
        selector: 'section#integration',
        classes: ['scroll-mt-16', 'sm:scroll-mt-16', 'lg:scroll-mt-20'],
      },
    ];

    for (const { selector, classes } of expectedScrollMargins) {
      const sectionEl = fixture.debugElement.query(By.css(selector))?.nativeElement as HTMLElement;
      expect(sectionEl).toBeTruthy();
      for (const cls of classes) {
        expect(sectionEl.classList.contains(cls)).toBe(true);
      }
      expect(sectionEl.classList.contains('scroll-mt-32')).toBe(false);
      expect(sectionEl.classList.contains('lg:scroll-mt-36')).toBe(false);
    }
  });
});
