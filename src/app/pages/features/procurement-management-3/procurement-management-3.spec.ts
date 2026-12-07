import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { ProcurementManagement3 } from './procurement-management-3';

describe('ProcurementManagement3', () => {
  let component: ProcurementManagement3;
  let fixture: ComponentFixture<ProcurementManagement3>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [ProcurementManagement3],
      providers: [
        provideRouter([
          { path: 'fitur/manajemen-pengadaan', component: ProcurementManagement3 },
        ]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/fitur/manajemen-pengadaan');

    fixture = TestBed.createComponent(ProcurementManagement3);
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

  it('should render the hero, big features, and twelve capabilities without section tabs', () => {
    const heroEl = fixture.debugElement.query(By.css('app-hero'));
    const tabsEl = fixture.debugElement.query(By.css('app-section-tabs'));
    const bigFeaturesEl = fixture.debugElement.query(By.css('app-big-features'));
    const twelveCapabilityEl = fixture.debugElement.query(By.css('app-twelve-capability'));
    const subfooterEl = fixture.debugElement.query(By.css('app-procurement-subfooter'));
    expect(heroEl).toBeTruthy();
    expect(tabsEl).toBeNull();
    expect(bigFeaturesEl).toBeTruthy();
    expect(twelveCapabilityEl).toBeTruthy();
    expect(subfooterEl).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#big-features'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#capabilities'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#procurement-subfooter'))).toBeTruthy();

    const subfooterCta = fixture.debugElement.query(
      By.css('a[data-testid="procurement-subfooter-cta"]'),
    );
    expect(subfooterCta.nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan/lanjutan',
    );

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).querySelector('div')?.children ?? [],
    ).map((el) => el.tagName.toLowerCase());
    expect(children).toEqual([
      'app-hero',
      'app-big-features',
      'app-twelve-capability',
      'app-procurement-subfooter',
    ]);
  });

  it('should scroll to top (0, 0) on initialization in browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
