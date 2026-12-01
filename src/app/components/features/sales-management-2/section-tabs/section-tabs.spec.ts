import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { FeatureTab, SectionTabs } from './section-tabs';

const SALES_TABS: readonly FeatureTab[] = [
  {
    id: 'three-main-strengths',
    titleKey: 'SALES_MANAGEMENT_2.TABS.THREE_MAIN_STRENGTHS',
    defaultTitle: 'COST · FULFILL · TRACE',
  },
  {
    id: 'one-order',
    titleKey: 'SALES_MANAGEMENT_2.TABS.ONE_ORDER',
    defaultTitle: 'ORDER TO CASH',
  },
  {
    id: 'functional-depth',
    titleKey: 'SALES_MANAGEMENT_2.TABS.FUNCTIONAL_DEPTH',
    defaultTitle: '10 KEY FEATURES',
  },
  {
    id: 'one-sales-order',
    titleKey: 'SALES_MANAGEMENT_2.TABS.ONE_SALES_ORDER',
    defaultTitle: 'ORDER 360°',
  },
  {
    id: 'from-shortcomings',
    titleKey: 'SALES_MANAGEMENT_2.TABS.FROM_SHORTCOMINGS',
    defaultTitle: 'EXECUTION',
  },
];

describe('SalesManagement2 SectionTabs', () => {
  let component: SectionTabs;
  let fixture: ComponentFixture<SectionTabs>;
  let translateService: TranslateService;

  beforeEach(async () => {
    window.history.replaceState(null, '', window.location.pathname);

    await TestBed.configureTestingModule({
      imports: [SectionTabs],
      providers: [
        provideTranslateService({
          fallbackLang: 'en',
          lang: 'en',
        }),
      ],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('en', {
      SALES_MANAGEMENT_2: {
        TABS: {
          NAV_ARIA_LABEL: 'Sales management sections',
          THREE_MAIN_STRENGTHS: 'COST · FULFILL · TRACE',
          ONE_ORDER: 'ORDER TO CASH',
          FUNCTIONAL_DEPTH: '10 KEY FEATURES',
          ONE_SALES_ORDER: 'ORDER 360°',
          FROM_SHORTCOMINGS: 'EXECUTION',
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(SectionTabs);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('tabs', SALES_TABS);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    window.history.replaceState(null, '', window.location.pathname);
  });

  it('should create the section-tabs component', () => {
    expect(component).toBeTruthy();
  });

  it('should render semantic nav landmark with 5 sales section links', () => {
    const nav = fixture.debugElement.query(By.css('nav'));
    const links = fixture.debugElement.queryAll(By.css('nav ul li a'));

    expect(nav).toBeTruthy();
    expect(nav.nativeElement.getAttribute('aria-label')).toBe('Sales management sections');
    expect(fixture.debugElement.query(By.css('[role="tablist"]'))).toBeNull();
    expect(links.length).toBe(5);
    expect(links[0].nativeElement.textContent.trim()).toBe('COST · FULFILL · TRACE');
    expect(links[1].nativeElement.textContent.trim()).toBe('ORDER TO CASH');
    expect(links[2].nativeElement.textContent.trim()).toBe('10 KEY FEATURES');
    expect(links[3].nativeElement.textContent.trim()).toBe('ORDER 360°');
    expect(links[4].nativeElement.textContent.trim()).toBe('EXECUTION');
  });

  it('should update activeTabId, aria-current, and scroll target section on tab click', () => {
    const targetEl = document.createElement('section');
    targetEl.id = 'one-sales-order';
    targetEl.setAttribute('tabindex', '-1');
    const scrollIntoViewSpy = vi.fn();
    targetEl.scrollIntoView = scrollIntoViewSpy;
    document.body.appendChild(targetEl);

    try {
      const link = fixture.debugElement.query(By.css('#tab-one-sales-order'))
        .nativeElement as HTMLAnchorElement;
      link.click();
      fixture.detectChanges();

      expect(component.activeTabId()).toBe('one-sales-order');
      expect(link.getAttribute('aria-current')).toBe('true');
      expect(scrollIntoViewSpy).toHaveBeenCalled();
    } finally {
      targetEl.remove();
    }
  });

  it('should activate sticky dynamic island state when scrolled past hero', () => {
    const hostEl = fixture.nativeElement as HTMLElement;
    vi.spyOn(hostEl, 'getBoundingClientRect').mockReturnValue({
      top: 76,
      bottom: 120,
      left: 0,
      right: 1280,
      width: 1280,
      height: 44,
      x: 0,
      y: 76,
      toJSON: () => ({}),
    });

    component.onWindowScroll();
    fixture.detectChanges();

    expect(component.isSticky()).toBe(true);
    const pill = fixture.debugElement.query(By.css('#sales-management-tabs .max-w-5xl'));
    expect(pill).toBeTruthy();
  });
});
