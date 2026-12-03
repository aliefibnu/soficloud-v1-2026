import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { SalesManagement2 } from './sales-management-2';

describe('SalesManagement2', () => {
  let component: SalesManagement2;
  let fixture: ComponentFixture<SalesManagement2>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [SalesManagement2],
      providers: [
        provideRouter([
          { path: 'fitur/manajemen-penjualan', component: SalesManagement2 },
          { path: 'fitur/manajemen-penjualan/lanjutan', component: SalesManagement2 },
        ]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/fitur/manajemen-penjualan');

    fixture = TestBed.createComponent(SalesManagement2);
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

  it('should render app-hero, app-three-main-strengths, app-functional-depth, and app-subfooter in order without app-section-tabs', () => {
    const expectedSelectors = [
      'app-hero',
      'app-three-main-strengths',
      'app-functional-depth',
      'app-subfooter',
    ];

    expect(fixture.debugElement.query(By.css('app-section-tabs'))).toBeNull();

    for (const selector of expectedSelectors) {
      expect(fixture.debugElement.query(By.css(selector))).toBeTruthy();
    }

    expect(fixture.debugElement.query(By.css('#three-main-strengths'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#functional-depth'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#subfooter'))).toBeTruthy();

    const subfooterCta = fixture.debugElement.query(By.css('a[data-testid="subfooter-cta"]'));
    expect(subfooterCta).toBeTruthy();
    expect(subfooterCta.nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-penjualan/lanjutan',
    );

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).querySelector('div')?.children ?? [],
    ).map((el) => el.tagName.toLowerCase());
    expect(children).toEqual(expectedSelectors);
  });

  it('should scroll to top (0, 0) on initialization in browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });

  it('should apply calibrated scroll-margin-top classes across both sections', () => {
    const expectedScrollMargins: ReadonlyArray<{
      selector: string;
      classes: readonly string[];
    }> = [
      {
        selector: 'section#three-main-strengths',
        classes: ['scroll-mt-14', 'sm:scroll-mt-16', 'lg:scroll-mt-14'],
      },
      {
        selector: 'section#functional-depth',
        classes: ['scroll-mt-12', 'sm:scroll-mt-14', 'lg:scroll-mt-12'],
      },
    ];

    for (const { selector, classes } of expectedScrollMargins) {
      const sectionEl = fixture.debugElement.query(By.css(selector))?.nativeElement as HTMLElement;
      expect(sectionEl).toBeTruthy();
      for (const cls of classes) {
        expect(sectionEl.classList.contains(cls)).toBe(true);
      }
    }
  });
});
