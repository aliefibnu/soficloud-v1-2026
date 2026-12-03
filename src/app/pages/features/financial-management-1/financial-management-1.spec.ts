import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { FinancialManagement1 } from './financial-management-1';

describe('FinancialManagement1', () => {
  let component: FinancialManagement1;
  let fixture: ComponentFixture<FinancialManagement1>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [FinancialManagement1],
      providers: [
        provideRouter([
          { path: 'fitur/manajemen-keuangan', component: FinancialManagement1 },
          { path: 'fitur/manajemen-keuangan/lanjutan', component: FinancialManagement1 },
        ]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/fitur/manajemen-keuangan');

    fixture = TestBed.createComponent(FinancialManagement1);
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

  it('should render app-hero, app-financial-control, app-ten-capabilities, and app-subfooter in order without app-section-tabs', () => {
    const heroEl = fixture.debugElement.query(By.css('app-hero'));
    const tabsEl = fixture.debugElement.query(By.css('app-section-tabs'));
    const financialControlEl = fixture.debugElement.query(By.css('app-financial-control'));
    const tenCapabilitiesEl = fixture.debugElement.query(By.css('app-ten-capabilities'));
    const subfooterEl = fixture.debugElement.query(By.css('app-subfooter'));
    expect(heroEl).toBeTruthy();
    expect(tabsEl).toBeNull();
    expect(financialControlEl).toBeTruthy();
    expect(tenCapabilitiesEl).toBeTruthy();
    expect(subfooterEl).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#financial-control'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#capabilities'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#subfooter'))).toBeTruthy();

    const subfooterCta = fixture.debugElement.query(By.css('a[data-testid="subfooter-cta"]'));
    expect(subfooterCta).toBeTruthy();
    expect(subfooterCta.nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-keuangan/lanjutan',
    );

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).querySelector('div')?.children ?? [],
    ).map((el) => el.tagName.toLowerCase());
    expect(children).toEqual([
      'app-hero',
      'app-financial-control',
      'app-ten-capabilities',
      'app-subfooter',
    ]);
  });

  it('should scroll to top (0, 0) on initialization in browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });

  it('should apply calibrated scroll-margin-top classes across both sections accounting for global html scroll-padding-top', () => {
    const expectedScrollMargins: ReadonlyArray<{
      selector: string;
      classes: readonly string[];
    }> = [
      {
        selector: 'section#financial-control',
        classes: ['scroll-mt-14', 'sm:scroll-mt-16', 'lg:scroll-mt-14'],
      },
      {
        selector: 'section#capabilities',
        classes: ['scroll-mt-12', 'sm:scroll-mt-14', 'lg:scroll-mt-12'],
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
