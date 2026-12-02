import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { FeatureTab, SectionTabs } from './section-tabs';

const PROCUREMENT_TABS: readonly FeatureTab[] = [
  {
    id: 'big-features',
    titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.BIG_FEATURES',
    defaultTitle: 'BIG FEATURES',
  },
  {
    id: 'capabilities',
    titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.TWELVE_CAPABILITY',
    defaultTitle: '12 CAPABILITY',
  },
  {
    id: 'p2p-tracking',
    titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.P2P_TRACKING',
    defaultTitle: 'P2P TRACKING',
  },
  {
    id: 'timeliness',
    titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.TIMELINESS',
    defaultTitle: 'TIMELINESS',
  },
  {
    id: 'control-center',
    titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.CONTROL_CENTER',
    defaultTitle: 'CONTROL CENTER',
  },
];

describe('ProcurementManagement3 SectionTabs', () => {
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
      PROCUREMENT_MANAGEMENT_3: {
        TABS: {
          NAV_ARIA_LABEL: 'Procurement management sections',
          BIG_FEATURES: 'BIG FEATURES',
          TWELVE_CAPABILITY: '12 CAPABILITY',
          P2P_TRACKING: 'P2P TRACKING',
          TIMELINESS: 'TIMELINESS',
          CONTROL_CENTER: 'CONTROL CENTER',
        },
      },
    });
    translateService.setTranslation('id', {
      PROCUREMENT_MANAGEMENT_3: {
        TABS: {
          NAV_ARIA_LABEL: 'Bagian manajemen pengadaan',
          BIG_FEATURES: 'FITUR UTAMA',
          TWELVE_CAPABILITY: '12 KAPABILITAS',
          P2P_TRACKING: 'PELACAKAN P2P',
          TIMELINESS: 'KETEPATAN WAKTU',
          CONTROL_CENTER: 'PUSAT KONTROL',
        },
      },
    });
    translateService.setTranslation('ja', {
      PROCUREMENT_MANAGEMENT_3: {
        TABS: {
          NAV_ARIA_LABEL: '購買管理セクション',
          BIG_FEATURES: '主要機能',
          TWELVE_CAPABILITY: '12の機能',
          P2P_TRACKING: 'P2P追跡',
          TIMELINESS: '納期遵守',
          CONTROL_CENTER: 'コントロールセンター',
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(SectionTabs);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('tabs', PROCUREMENT_TABS);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    window.history.replaceState(null, '', window.location.pathname);
  });

  it('should create the section-tabs component', () => {
    expect(component).toBeTruthy();
  });

  it('should render semantic nav landmark with 5 fragment links and no tablist ARIA anti-pattern', () => {
    const root = fixture.debugElement.query(By.css('#procurement-management-tabs'));
    expect(root).toBeTruthy();

    const nav = fixture.debugElement.query(By.css('nav'));
    expect(nav).toBeTruthy();
    expect(nav.nativeElement.getAttribute('aria-label')).toBe('Procurement management sections');

    expect(fixture.debugElement.query(By.css('[role="tablist"]'))).toBeNull();
    expect(fixture.debugElement.query(By.css('[role="tab"]'))).toBeNull();

    const links = fixture.debugElement.queryAll(By.css('nav ul li a'));
    expect(links.length).toBe(5);
    expect(links[0].nativeElement.textContent.trim()).toBe('BIG FEATURES');
    expect(links[0].nativeElement.getAttribute('href')).toBe(component.getTabHref('big-features'));
    expect(links[1].nativeElement.textContent.trim()).toBe('12 CAPABILITY');
    expect(links[1].nativeElement.getAttribute('href')).toBe(component.getTabHref('capabilities'));
    expect(links[2].nativeElement.textContent.trim()).toBe('P2P TRACKING');
    expect(links[2].nativeElement.getAttribute('href')).toBe(component.getTabHref('p2p-tracking'));
    expect(links[3].nativeElement.textContent.trim()).toBe('TIMELINESS');
    expect(links[3].nativeElement.getAttribute('href')).toBe(component.getTabHref('timeliness'));
    expect(links[4].nativeElement.textContent.trim()).toBe('CONTROL CENTER');
    expect(links[4].nativeElement.getAttribute('href')).toBe(component.getTabHref('control-center'));
  });

  it('should mark only the first tab active by default with aria-current and section-tabs styling classes', () => {
    const links = fixture.debugElement.queryAll(By.css('nav ul li a'));
    expect(component.activeTabId()).toBe('big-features');
    expect(links[0].nativeElement.getAttribute('aria-current')).toBe('true');
    expect(links[0].nativeElement.classList.contains('text-[#23244E]')).toBe(true);
    expect(links[0].nativeElement.classList.contains('py-2')).toBe(true);
    expect(links[0].nativeElement.classList.contains('px-2.5')).toBe(true);

    for (let i = 1; i < links.length; i++) {
      expect(links[i].nativeElement.getAttribute('aria-current')).toBeNull();
      expect(links[i].nativeElement.classList.contains('text-[#B1B1B1DD]')).toBe(true);
    }
  });

  it('should render dynamic-island width, responsive list container, and 3px baseline indicator', () => {
    component.isSticky.set(false);
    fixture.detectChanges();

    const island = fixture.debugElement.query(By.css('.lg\\:max-w-310'));
    expect(island).toBeTruthy();

    const overflowContainer = fixture.debugElement.query(By.css('.min-w-270.xl\\:min-w-0'));
    expect(overflowContainer).toBeTruthy();

    const list = fixture.debugElement.query(By.css('ul.tabs-list'));
    expect(list).toBeTruthy();
    expect(list.nativeElement.classList.contains('px-6')).toBe(true);
    expect(list.nativeElement.classList.contains('sm:px-10')).toBe(true);
    expect(list.nativeElement.classList.contains('lg:px-17.5')).toBe(true);

    const baseLine = fixture.debugElement.query(By.css('.bg-\\[\\#D9D9D9\\]'));
    expect(baseLine).toBeTruthy();
    expect(baseLine.nativeElement.classList.contains('overflow-hidden')).toBe(true);
    expect(baseLine.nativeElement.classList.contains('rounded-full')).toBe(true);

    const indicator = fixture.debugElement.query(By.css('.tab-indicator.bg-\\[\\#365AD2\\]'));
    expect(indicator).toBeTruthy();
  });

  it('should update indicator on window resize and recalculate dimensions from bounding boxes', () => {
    const updateSpy = vi.spyOn(component, 'updateIndicator');
    window.dispatchEvent(new Event('resize'));
    expect(updateSpy).toHaveBeenCalled();
    updateSpy.mockRestore();

    const listEl = component.tabsListRef()?.nativeElement;
    expect(listEl).toBeTruthy();
    if (!listEl) return;

    const firstLink = listEl.querySelector('[data-tab-id="big-features"]') as HTMLElement;
    const secondLink = listEl.querySelector('[data-tab-id="capabilities"]') as HTMLElement;
    expect(firstLink).toBeTruthy();
    expect(secondLink).toBeTruthy();

    vi.spyOn(firstLink, 'getBoundingClientRect').mockReturnValue({
      left: 70,
      top: 100,
      width: 120,
      height: 44,
      right: 190,
      bottom: 144,
      x: 70,
      y: 100,
      toJSON: () => {},
    });

    vi.spyOn(secondLink, 'getBoundingClientRect').mockReturnValue({
      left: 260,
      top: 100,
      width: 130,
      height: 44,
      right: 390,
      bottom: 144,
      x: 260,
      y: 100,
      toJSON: () => {},
    });

    component.activeTabId.set('capabilities');
    component.updateIndicator();

    expect(component.indicatorLeft()).toBe(190);
    expect(component.indicatorWidth()).toBe(130);
  });

  it('should support defaultTitle fallback when titleKey is omitted', async () => {
    const customTabs: readonly FeatureTab[] = [
      { id: 'overview', defaultTitle: 'OVERVIEW' },
      { id: 'details', defaultTitle: 'DETAILS' },
    ];
    fixture.componentRef.setInput('tabs', customTabs);
    fixture.componentRef.setInput('navAriaLabel', 'Custom sections');
    fixture.detectChanges();
    await fixture.whenStable();

    const nav = fixture.debugElement.query(By.css('nav'));
    expect(nav.nativeElement.getAttribute('aria-label')).toBe('Custom sections');

    const links = fixture.debugElement.queryAll(By.css('nav ul li a'));
    expect(links.length).toBe(2);
    expect(links[0].nativeElement.textContent.trim()).toBe('OVERVIEW');
    expect(links[1].nativeElement.textContent.trim()).toBe('DETAILS');
    expect(component.activeTabId()).toBe('overview');
  });

  it('should switch active tab, update aria-current and URL hash on click', () => {
    const replaceStateSpy = vi.spyOn(window.history, 'replaceState');
    const links = fixture.debugElement.queryAll(By.css('nav ul li a'));

    links[2].nativeElement.click();
    fixture.detectChanges();

    expect(component.activeTabId()).toBe('p2p-tracking');
    expect(links[2].nativeElement.getAttribute('aria-current')).toBe('true');
    expect(links[0].nativeElement.getAttribute('aria-current')).toBeNull();
    expect(replaceStateSpy).toHaveBeenCalledWith(null, '', component.getTabHref('p2p-tracking'));

    replaceStateSpy.mockRestore();
  });

  it('should preserve modified, non-primary, and already-prevented link clicks without switching tabs', () => {
    const replaceStateSpy = vi.spyOn(window.history, 'replaceState');
    const selectTabSpy = vi.spyOn(component, 'selectTab');

    const modifiers: readonly MouseEventInit[] = [
      { ctrlKey: true, button: 0, cancelable: true },
      { metaKey: true, button: 0, cancelable: true },
      { shiftKey: true, button: 0, cancelable: true },
      { altKey: true, button: 0, cancelable: true },
      { button: 1, cancelable: true },
    ];

    for (const init of modifiers) {
      const event = new MouseEvent('click', init);
      component.onTabClick(event, 'timeliness');
      expect(event.defaultPrevented).toBe(false);
    }

    const alreadyPrevented = new MouseEvent('click', { button: 0, cancelable: true });
    alreadyPrevented.preventDefault();
    component.onTabClick(alreadyPrevented, 'timeliness');

    expect(selectTabSpy).not.toHaveBeenCalled();
    expect(replaceStateSpy).not.toHaveBeenCalled();
    expect(component.activeTabId()).toBe('big-features');

    const primaryClick = new MouseEvent('click', { button: 0, cancelable: true });
    component.onTabClick(primaryClick, 'timeliness');
    expect(primaryClick.defaultPrevented).toBe(true);
    expect(selectTabSpy).toHaveBeenCalledWith('timeliness');
    expect(component.activeTabId()).toBe('timeliness');

    selectTabSpy.mockRestore();
    replaceStateSpy.mockRestore();
  });

  it('should scroll smoothly to matching target section and focus it when tabindex is present', () => {
    const dummySection = document.createElement('section');
    dummySection.id = 'timeliness';
    dummySection.setAttribute('tabindex', '-1');
    const scrollSpy = vi.fn();
    const focusSpy = vi.fn();
    dummySection.scrollIntoView = scrollSpy;
    dummySection.focus = focusSpy;
    document.body.appendChild(dummySection);

    try {
      component.selectTab('timeliness');
      expect(scrollSpy).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      });
      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true });
    } finally {
      document.body.removeChild(dummySection);
    }
  });

  it('should respect prefers-reduced-motion when scrolling to a section', () => {
    const originalMatchMedia = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
        media: '(prefers-reduced-motion: reduce)',
      }),
    });

    const dummySection = document.createElement('section');
    dummySection.id = 'control-center';
    const scrollSpy = vi.fn();
    dummySection.scrollIntoView = scrollSpy;
    document.body.appendChild(dummySection);

    try {
      component.selectTab('control-center');
      expect(scrollSpy).toHaveBeenCalledWith({
        behavior: 'auto',
        block: 'start',
      });
    } finally {
      document.body.removeChild(dummySection);
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: originalMatchMedia,
      });
    }
  });

  it('should localize tab labels when switching languages to id and ja', async () => {
    translateService.use('id');
    fixture.detectChanges();
    await fixture.whenStable();

    let links = fixture.debugElement.queryAll(By.css('nav ul li a'));
    expect(links[0].nativeElement.textContent.trim()).toBe('FITUR UTAMA');
    expect(links[1].nativeElement.textContent.trim()).toBe('12 KAPABILITAS');
    expect(links[2].nativeElement.textContent.trim()).toBe('PELACAKAN P2P');
    expect(links[3].nativeElement.textContent.trim()).toBe('KETEPATAN WAKTU');
    expect(links[4].nativeElement.textContent.trim()).toBe('PUSAT KONTROL');

    translateService.use('ja');
    fixture.detectChanges();
    await fixture.whenStable();

    links = fixture.debugElement.queryAll(By.css('nav ul li a'));
    expect(links[0].nativeElement.textContent.trim()).toBe('主要機能');
    expect(links[1].nativeElement.textContent.trim()).toBe('12の機能');
    expect(links[2].nativeElement.textContent.trim()).toBe('P2P追跡');
    expect(links[3].nativeElement.textContent.trim()).toBe('納期遵守');
    expect(links[4].nativeElement.textContent.trim()).toBe('コントロールセンター');
  });

  it('should toggle sticky dynamic-island state with hysteresis and constant vertical height classes', () => {
    vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1280);
    component.isSticky.set(false);
    fixture.detectChanges();

    const hostEl = fixture.nativeElement as HTMLElement;
    expect(hostEl.classList.contains('[overflow-anchor:none]')).toBe(true);

    const firstLink = fixture.debugElement.query(By.css('nav ul li a')).nativeElement as HTMLElement;
    const initialLinkClasses = firstLink.className;

    const rectSpy = vi.spyOn(hostEl, 'getBoundingClientRect').mockReturnValue({
      top: 79,
      bottom: 139,
      left: 0,
      right: 1280,
      width: 1280,
      height: 60,
      x: 0,
      y: 79,
      toJSON: () => {},
    });
    component.onWindowScroll();
    expect(component.isSticky()).toBe(false);

    rectSpy.mockReturnValue({
      top: 76,
      bottom: 136,
      left: 0,
      right: 1280,
      width: 1280,
      height: 60,
      x: 0,
      y: 76,
      toJSON: () => {},
    });
    component.onWindowScroll();
    expect(component.isSticky()).toBe(true);
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('.rounded-b-\\[24px\\]'))).toBeTruthy();
    expect(firstLink.className).toBe(initialLinkClasses);

    rectSpy.mockReturnValue({
      top: 80,
      bottom: 140,
      left: 0,
      right: 1280,
      width: 1280,
      height: 60,
      x: 0,
      y: 80,
      toJSON: () => {},
    });
    component.onWindowScroll();
    expect(component.isSticky()).toBe(true);

    rectSpy.mockReturnValue({
      top: 82,
      bottom: 142,
      left: 0,
      right: 1280,
      width: 1280,
      height: 60,
      x: 0,
      y: 82,
      toJSON: () => {},
    });
    component.onWindowScroll();
    expect(component.isSticky()).toBe(false);
  });

  it('should update activeTabId based on reading-line position of sections in DOM', () => {
    const s1 = document.createElement('section');
    s1.id = 'big-features';
    const s2 = document.createElement('section');
    s2.id = 'capabilities';
    document.body.appendChild(s1);
    document.body.appendChild(s2);

    try {
      vi.spyOn(s1, 'getBoundingClientRect').mockReturnValue({
        top: -600,
        bottom: 200,
        left: 0,
        right: 1200,
        width: 1200,
        height: 800,
        x: 0,
        y: -600,
        toJSON: () => {},
      });

      vi.spyOn(s2, 'getBoundingClientRect').mockReturnValue({
        top: 200,
        bottom: 1000,
        left: 0,
        right: 1200,
        width: 1200,
        height: 800,
        x: 0,
        y: 200,
        toJSON: () => {},
      });

      component.updateActiveSectionByScroll();
      expect(component.activeTabId()).toBe('capabilities');
    } finally {
      document.body.removeChild(s1);
      document.body.removeChild(s2);
    }
  });

  it('should disconnect observer and clean up listeners on destroy', () => {
    const disconnectSpy = vi.fn();
    const cleanupSpy = vi.fn();
    (component as unknown as { resizeObserver?: { disconnect: () => void } }).resizeObserver = {
      disconnect: disconnectSpy,
    };
    (component as unknown as { scrollendCleanup?: () => void }).scrollendCleanup = cleanupSpy;

    component.ngOnDestroy();
    expect(disconnectSpy).toHaveBeenCalled();
    expect(cleanupSpy).toHaveBeenCalled();
  });

  it('should emit route-qualified hrefs when navigated via Router so Ctrl+Click stays on the current route', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [SectionTabs],
      providers: [
        provideRouter([{ path: 'fitur/manajemen-pengadaan', component: SectionTabs }]),
        provideTranslateService({ fallbackLang: 'en', lang: 'en' }),
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/fitur/manajemen-pengadaan');

    const routedFixture = TestBed.createComponent(SectionTabs);
    routedFixture.componentRef.setInput('tabs', PROCUREMENT_TABS);
    routedFixture.detectChanges();
    await routedFixture.whenStable();

    const links = routedFixture.debugElement.queryAll(By.css('nav ul li a'));
    expect(links[0].nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan#big-features',
    );
    expect(links[1].nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan#capabilities',
    );
  });

  it('should activate and scroll to the matching section when initialized with a URL hash', async () => {
    vi.useFakeTimers();
    const dummySection = document.createElement('section');
    dummySection.id = 'capabilities';
    dummySection.setAttribute('tabindex', '-1');
    const scrollSpy = vi.fn();
    const focusSpy = vi.fn();
    dummySection.scrollIntoView = scrollSpy;
    dummySection.focus = focusSpy;
    document.body.appendChild(dummySection);

    window.history.replaceState(null, '', '#capabilities');

    try {
      const hashFixture = TestBed.createComponent(SectionTabs);
      hashFixture.componentRef.setInput('tabs', PROCUREMENT_TABS);
      hashFixture.detectChanges();

      expect(hashFixture.componentInstance.activeTabId()).toBe('capabilities');
      vi.advanceTimersByTime(60);

      expect(scrollSpy).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true });
    } finally {
      vi.useRealTimers();
      document.body.removeChild(dummySection);
    }
  });

  it('should cancel pending initial hash scroll when another tab is selected before the timer fires', () => {
    vi.useFakeTimers();
    const initialSection = document.createElement('section');
    initialSection.id = 'capabilities';
    initialSection.setAttribute('tabindex', '-1');
    const initialScrollSpy = vi.fn();
    const initialFocusSpy = vi.fn();
    initialSection.scrollIntoView = initialScrollSpy;
    initialSection.focus = initialFocusSpy;

    const clickedSection = document.createElement('section');
    clickedSection.id = 'timeliness';
    clickedSection.setAttribute('tabindex', '-1');
    const clickedScrollSpy = vi.fn();
    const clickedFocusSpy = vi.fn();
    clickedSection.scrollIntoView = clickedScrollSpy;
    clickedSection.focus = clickedFocusSpy;

    document.body.appendChild(initialSection);
    document.body.appendChild(clickedSection);

    window.history.replaceState(null, '', '#capabilities');

    try {
      const hashFixture = TestBed.createComponent(SectionTabs);
      hashFixture.componentRef.setInput('tabs', PROCUREMENT_TABS);
      hashFixture.detectChanges();

      hashFixture.componentInstance.selectTab('timeliness');
      vi.advanceTimersByTime(60);

      expect(hashFixture.componentInstance.activeTabId()).toBe('timeliness');
      expect(clickedScrollSpy).toHaveBeenCalledTimes(1);
      expect(clickedFocusSpy).toHaveBeenCalledTimes(1);
      expect(initialScrollSpy).not.toHaveBeenCalled();
      expect(initialFocusSpy).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
      document.body.removeChild(initialSection);
      document.body.removeChild(clickedSection);
    }
  });
});
