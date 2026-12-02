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

  it('should render app-hero, app-section-tabs, app-big-features, app-twelve-capability, app-p2p-tracking, and app-timeliness in order with all 5 procurement tabs', () => {
    const heroEl = fixture.debugElement.query(By.css('app-hero'));
    const tabsEl = fixture.debugElement.query(By.css('app-section-tabs'));
    const bigFeaturesEl = fixture.debugElement.query(By.css('app-big-features'));
    const twelveCapabilityEl = fixture.debugElement.query(By.css('app-twelve-capability'));
    const p2pTrackingEl = fixture.debugElement.query(By.css('app-p2p-tracking'));
    const timelinessEl = fixture.debugElement.query(By.css('app-timeliness'));
    expect(heroEl).toBeTruthy();
    expect(tabsEl).toBeTruthy();
    expect(bigFeaturesEl).toBeTruthy();
    expect(twelveCapabilityEl).toBeTruthy();
    expect(p2pTrackingEl).toBeTruthy();
    expect(timelinessEl).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#big-features'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#capabilities'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#p2p-tracking'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#timeliness'))).toBeTruthy();

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).querySelector('div')?.children ?? [],
    ).map((el) => el.tagName.toLowerCase());
    expect(children).toEqual([
      'app-hero',
      'app-section-tabs',
      'app-big-features',
      'app-twelve-capability',
      'app-p2p-tracking',
      'app-timeliness',
    ]);

    const tabLinks = fixture.debugElement.queryAll(By.css('app-section-tabs nav ul li a'));
    expect(tabLinks.length).toBe(5);
    expect(tabLinks[0].nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan#big-features',
    );
    expect(tabLinks[1].nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan#capabilities',
    );
    expect(tabLinks[2].nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan#p2p-tracking',
    );
    expect(tabLinks[3].nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan#timeliness',
    );
    expect(tabLinks[4].nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan#control-center',
    );
    expect(component.tabs.map((t) => t.id)).toEqual([
      'big-features',
      'capabilities',
      'p2p-tracking',
      'timeliness',
      'control-center',
    ]);
  });

  it('should scroll to top (0, 0) on initialization in browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
