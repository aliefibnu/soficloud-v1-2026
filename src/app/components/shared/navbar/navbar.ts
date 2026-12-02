import { isPlatformBrowser, NgOptimizedImage, NgTemplateOutlet, PlatformLocation } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  NavigationSkipped,
  NavigationSkippedCode,
  Router,
  Scroll,
} from '@angular/router';
import { filter } from 'rxjs';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageOption, LanguageService } from '../../../systems/lib/language.service';
import { LandingAnchorService } from '../../../systems/lib/landing-anchor.service';
import { listenWindowScrollRaf } from '../../../systems/lib/viewport-observer';

export interface NavLink {
  key: string;
  href: string;
}

@Component({
  selector: 'app-navbar',
  imports: [TranslatePipe, NgOptimizedImage, NgTemplateOutlet],
  templateUrl: './navbar.html',
  host: {
    class: 'block sticky top-0 z-[60]',
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'closeMenus()',
  },
})
export class Navbar {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject(ElementRef);
  private readonly languageService = inject(LanguageService);
  private readonly anchorService = inject(LandingAnchorService);
  private readonly router = inject(Router);
  private readonly platformLocation = inject(PlatformLocation);

  readonly mobileSheetRef = viewChild<ElementRef<HTMLElement>>('mobileSheet');

  readonly navLinks: readonly NavLink[] = [
    { key: 'HEADER.NAV.FEATURES', href: '#features' },
    { key: 'HEADER.NAV.SOLUTIONS', href: '#solutions' },
    { key: 'HEADER.NAV.TESTIMONIALS', href: '#customers' },
    { key: 'HEADER.NAV.PRICING', href: '#pricing' },
    { key: 'HEADER.NAV.CONTACT', href: '#contact' },
  ];

  private isLandingUrl(url: string): boolean {
    const path = url.split(/[?#]/)[0];
    return path === '' || path === '/';
  }

  private isScheduleDemoUrl(url: string): boolean {
    const path = url.split(/[?#]/)[0];
    return path === '/jadwalkan-demo';
  }

  private get initialPath(): string {
    return this.router.url && this.router.url !== '/'
      ? this.router.url
      : this.platformLocation.pathname || '/';
  }

  readonly isLandingPage = signal(this.isLandingUrl(this.initialPath));
  readonly isScheduleDemoPage = signal(this.isScheduleDemoUrl(this.initialPath));
  private readonly rawActiveLinkKey = signal<string | null>(null);
  readonly activeLinkKey = computed(() => (this.isLandingPage() ? this.rawActiveLinkKey() : null));
  readonly isLangMenuOpen = signal(false);
  readonly isMobileMenuOpen = signal(false);
  readonly isMobileLangSheetOpen = signal(false);

  private pendingFragmentNavigationId: number | null = null;
  private pendingFragmentRequestId: number | null = null;
  private pendingFragmentFallbackTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    listenWindowScrollRaf(() => {
      if (this.isLandingPage()) {
        this.updateActiveSection();
      }
    });

    this.router.events
      .pipe(
        filter(
          (e): e is NavigationEnd | NavigationSkipped =>
            e instanceof NavigationEnd ||
            (e instanceof NavigationSkipped &&
              e.code === NavigationSkippedCode.IgnoredSameUrlNavigation),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((e) => {
        const url = e instanceof NavigationEnd ? e.urlAfterRedirects : e.url;
        const isLanding = this.isLandingUrl(url);
        const isScheduleDemo = this.isScheduleDemoUrl(url);
        this.isLandingPage.set(isLanding);
        this.isScheduleDemoPage.set(isScheduleDemo);
        this.clearPendingFragment();

        const fragment =
          this.router.parseUrl(url).fragment ||
          this.router.routerState.snapshot.root.fragment;

        if (isLanding) {
          if (this.isBrowser) {
            if (fragment) {
              this.anchorService.revealUpToAnchor(fragment);
              this.scheduleFragmentScroll(e.id, fragment, true);
            } else if (this.rawActiveLinkKey() !== null) {
              this.rawActiveLinkKey.set(null);
            }
          }
        } else if (isScheduleDemo) {
          this.rawActiveLinkKey.set(null);
          if (this.isBrowser && fragment) {
            this.scheduleFragmentScroll(e.id, fragment, false);
          }
        } else {
          this.rawActiveLinkKey.set(null);
        }
      });

    this.router.events
      .pipe(
        filter((e): e is Scroll => e instanceof Scroll),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((e) => {
        if (!this.isBrowser || this.pendingFragmentNavigationId !== e.routerEvent.id) {
          return;
        }
        const hasNewerAnchorAction =
          this.anchorService.currentRequestId !== this.pendingFragmentRequestId;
        this.clearPendingFragment();
        if (hasNewerAnchorAction) {
          return;
        }
        const fragment = e.anchor || this.router.parseUrl(this.router.url).fragment;
        if (!fragment) {
          return;
        }
        const focusTarget = this.anchorService.consumePendingFocusRequest(fragment);
        if (this.isLandingPage()) {
          if (focusTarget) {
            void this.anchorService.scrollToAnchor(fragment, () => this.updateActiveSection(), true);
          } else {
            void this.anchorService.scrollToAnchor(fragment, () => this.updateActiveSection());
          }
        } else if (this.isScheduleDemoPage()) {
          if (focusTarget) {
            void this.anchorService.scrollToAnchor(fragment, undefined, true);
          } else {
            void this.anchorService.scrollToAnchor(fragment);
          }
        }
      });

    if (this.isBrowser) {
      afterNextRender(() => {
        if (this.isLandingPage()) {
          this.updateActiveSection();
        }
      });

      this.destroyRef.onDestroy(() => {
        this.clearPendingFragment();
      });
    }
  }

  private scheduleFragmentScroll(navId: number, fragment: string, isLanding: boolean): void {
    this.pendingFragmentNavigationId = navId;
    this.pendingFragmentRequestId = this.anchorService.currentRequestId;
    // Fallback for initial SSR hydration where RouterScroller suppresses the Scroll event
    this.pendingFragmentFallbackTimer = setTimeout(() => {
      if (this.pendingFragmentNavigationId !== navId) {
        return;
      }
      const hasNewerAnchorAction =
        this.anchorService.currentRequestId !== this.pendingFragmentRequestId;
      this.clearPendingFragment();
      if (hasNewerAnchorAction) {
        return;
      }
      if (isLanding) {
        const focusTarget = this.anchorService.consumePendingFocusRequest(fragment);
        if (focusTarget) {
          void this.anchorService.scrollToAnchor(fragment, () => this.updateActiveSection(), true);
        } else {
          void this.anchorService.scrollToAnchor(fragment, () => this.updateActiveSection());
        }
      } else {
        const focusTarget = this.anchorService.consumePendingFocusRequest(fragment);
        if (focusTarget) {
          void this.anchorService.scrollToAnchor(fragment, undefined, true);
        } else {
          void this.anchorService.scrollToAnchor(fragment);
        }
      }
    }, 120);
  }

  private clearPendingFragment(): void {
    this.pendingFragmentNavigationId = null;
    this.pendingFragmentRequestId = null;
    if (this.pendingFragmentFallbackTimer !== null) {
      clearTimeout(this.pendingFragmentFallbackTimer);
      this.pendingFragmentFallbackTimer = null;
    }
  }

  get languages(): readonly LanguageOption[] {
    return this.languageService.languages;
  }

  get selectedLang(): LanguageOption {
    return this.languageService.selectedLanguageOption();
  }

  toggleLangMenu(event?: MouseEvent): void {
    event?.stopPropagation();
    this.isLangMenuOpen.update((open) => !open);
  }

  selectLang(lang: LanguageOption): void {
    this.languageService.setLanguage(lang.code);
    this.isLangMenuOpen.set(false);
  }

  openMobileLangSheet(): void {
    this.isMobileLangSheetOpen.set(true);
    setTimeout(() => {
      const sheetEl = this.mobileSheetRef()?.nativeElement;
      if (sheetEl) {
        const selectedBtn =
          (sheetEl.querySelector('button[role="option"][aria-selected="true"]') as HTMLElement) ||
          (sheetEl.querySelector('button[role="option"]') as HTMLElement);
        selectedBtn?.focus();
      }
    }, 50);
  }

  closeMobileLangSheet(): void {
    this.isMobileLangSheetOpen.set(false);
  }

  selectMobileLang(lang: LanguageOption): void {
    this.languageService.setLanguage(lang.code);
    setTimeout(() => {
      this.closeMobileLangSheet();
    }, 200);
  }

  onSheetKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      const sheetEl = this.mobileSheetRef()?.nativeElement;
      if (!sheetEl) return;
      const focusables = sheetEl.querySelectorAll<HTMLElement>('button:not([disabled])');
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
    this.isLangMenuOpen.set(false);
    if (!this.isMobileMenuOpen()) {
      this.isMobileLangSheetOpen.set(false);
    }
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
    this.isMobileLangSheetOpen.set(false);
  }

  onDocumentClick(event: MouseEvent): void {
    if (this.isLangMenuOpen() && !this.elementRef.nativeElement.contains(event.target as Node)) {
      this.isLangMenuOpen.set(false);
    }
  }

  closeMenus(): void {
    this.isMobileMenuOpen.set(false);
    this.isLangMenuOpen.set(false);
    this.isMobileLangSheetOpen.set(false);
  }

  onNavClick(linkKey: string, href?: string, event?: Event): void {
    if (this.anchorService.isModifiedClick(event)) {
      return;
    }

    if (this.isLandingPage()) {
      this.rawActiveLinkKey.set(linkKey);
      if (href) {
        event?.preventDefault();
        this.clearPendingFragment();
        const cleanId = this.anchorService.normalizeAnchor(href);
        void this.anchorService.scrollToAnchor(cleanId, () => this.updateActiveSection(), true);
        this.anchorService.pushHashIfChanged(cleanId);
      }
    } else if (href) {
      event?.preventDefault();
      const cleanId = this.anchorService.normalizeAnchor(href);
      this.router.navigate(['/'], { fragment: cleanId });
    }
  }

  onMobileNavClick(linkKey: string, href?: string, event?: Event): void {
    if (this.anchorService.isModifiedClick(event)) {
      return;
    }

    this.onNavClick(linkKey, href, event);
    this.closeMobileMenu();
  }

  onScheduleDemo(): void {
    if (this.isScheduleDemoPage()) {
      this.clearPendingFragment();
      void this.anchorService.scrollToAnchor('schedule-demo-form');
      this.anchorService.pushHashIfChanged('schedule-demo-form');
    } else {
      this.router.navigate(['/jadwalkan-demo']);
    }
  }

  onWindowScroll(): void {
    if (!this.isBrowser || !this.isLandingPage()) return;
    this.updateActiveSection();
  }

  updateActiveSection(): void {
    if (!this.isBrowser || !this.isLandingPage()) {
      if (this.rawActiveLinkKey() !== null) {
        this.rawActiveLinkKey.set(null);
      }
      return;
    }
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const windowH = window.innerHeight;
    const docH = document.documentElement.scrollHeight;

    // Scrolled near the bottom of a scrollable page -> activate Kontak
    if (docH > windowH && scrollY + windowH >= docH - 60) {
      this.rawActiveLinkKey.set('HEADER.NAV.CONTACT');
      return;
    }

    const threshold = 140; // Reference reading line just beneath the navbar
    const featuresEl = this.anchorService.resolveTargetElement('features');
    const businessModelEl = this.anchorService.resolveTargetElement('solutions');
    const customersEl = this.anchorService.resolveTargetElement('customers');
    const pricingEl = this.anchorService.resolveTargetElement('pricing');
    const ctaEl = this.anchorService.resolveTargetElement('contact');

    if (!featuresEl) {
      this.rawActiveLinkKey.set(null);
      return;
    }

    const featuresTop = featuresEl.getBoundingClientRect().top;
    // Above features (Hero or Business Control interactive canvas)
    if (featuresTop > threshold) {
      this.rawActiveLinkKey.set(null);
      return;
    }

    const businessModelTop = businessModelEl?.getBoundingClientRect().top ?? Infinity;
    if (businessModelTop > threshold) {
      // Inside features or why-choose-us
      this.rawActiveLinkKey.set('HEADER.NAV.FEATURES');
      return;
    }

    const customersTop = customersEl?.getBoundingClientRect().top ?? Infinity;
    if (customersTop > threshold) {
      // Inside business-model / solutions
      this.rawActiveLinkKey.set('HEADER.NAV.SOLUTIONS');
      return;
    }

    const pricingTop = pricingEl?.getBoundingClientRect().top;
    if (pricingTop !== undefined && pricingTop > threshold) {
      // Inside customers / testimonials
      this.rawActiveLinkKey.set('HEADER.NAV.TESTIMONIALS');
      return;
    }

    const ctaTop = ctaEl?.getBoundingClientRect().top ?? Infinity;
    if (ctaTop > threshold) {
      // Inside pricing
      this.rawActiveLinkKey.set(pricingEl ? 'HEADER.NAV.PRICING' : 'HEADER.NAV.TESTIMONIALS');
      return;
    }

    // Inside CTA / Contact
    this.rawActiveLinkKey.set('HEADER.NAV.CONTACT');
  }
}
