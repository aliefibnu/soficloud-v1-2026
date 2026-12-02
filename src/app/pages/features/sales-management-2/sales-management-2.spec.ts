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
        provideRouter([{ path: 'fitur/manajemen-penjualan', component: SalesManagement2 }]),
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

  it('should render all sales-management-2 components in the specified order', () => {
    const expectedSelectors = [
      'app-hero',
      'app-section-tabs',
      'app-three-main-strengths',
      'app-one-order',
      'app-functional-depth',
      'app-one-sales-order',
      'app-from-shortcomings',
      'app-subfooter',
    ];

    for (const selector of expectedSelectors) {
      expect(fixture.debugElement.query(By.css(selector))).toBeTruthy();
    }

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
});
