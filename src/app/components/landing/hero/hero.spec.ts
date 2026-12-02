import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { vi } from 'vitest';
import { LandingAnchorService } from '../../../systems/lib/landing-anchor.service';
import { Hero } from './hero';

describe('Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;
  let translateService: TranslateService;
  let router: Router;
  let originalUrl: string;

  beforeEach(async () => {
    originalUrl = window.location.pathname + window.location.search + window.location.hash;

    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [
        provideRouter([]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      HERO: {
        BADGE: 'SOFICLOUD ENTERPRISE RESOURCE PLANNING',
        TITLE_LINE_1: 'Software ERP Terintegrasi Untuk',
        TITLE_LINE_2_PREFIX: 'Bisnis Yang ',
        TITLE_LINE_2_HIGHLIGHT: 'Terus Bertumbuh',
        SUBTITLE: 'Kelola seluruh proses bisnis dalam satu sistem yang terhubung, dari operasional hingga keuangan.',
        ACTIONS: {
          CONTACT_US: 'Kontak Kami',
          WATCH_VIDEO: 'Lihat Video',
          ABOUT_SOFICLOUD: 'Kenali Soficloud',
        },
        ARIA: {
          CONTACT_US: 'Hubungi tim Soficloud',
          WATCH_VIDEO: 'Tonton video demonstrasi Soficloud',
          ABOUT_SOFICLOUD: 'Kenali lebih lanjut tentang Soficloud',
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    TestBed.inject(LandingAnchorService).reset();
    vi.restoreAllMocks();
    window.history.replaceState(null, '', originalUrl || '/');
  });

  it('should create the hero component', () => {
    expect(component).toBeTruthy();
  });

  it('should not render the top badge above the title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const badge = compiled.querySelector('.border-\\[\\#93c5fd\\]\\/70');
    expect(badge).toBeNull();
  });

  it('should render the H1 headline with Inter Extra Bold styling and highlighted text', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const h1 = compiled.querySelector('h1');
    expect(h1).toBeTruthy();
    expect(h1?.classList.contains('font-inter')).toBe(true);
    expect(h1?.classList.contains('font-extrabold')).toBe(true);
    expect(h1?.textContent).toContain('Software ERP Terintegrasi Untuk');
    expect(h1?.textContent).toContain('Bisnis Yang');
    expect(h1?.textContent).toContain('Terus Bertumbuh');

    const highlightedSpan = h1?.querySelector('.text-\\[\\#1C73E8\\]');
    expect(highlightedSpan?.textContent).toContain('Terus Bertumbuh');
  });

  it('should render the subtitle with DM Sans Regular styling', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const subtitle = compiled.querySelector('p');
    expect(subtitle).toBeTruthy();
    expect(subtitle?.classList.contains('font-dm-sans')).toBe(true);
    expect(subtitle?.classList.contains('font-normal')).toBe(true);
    expect(subtitle?.textContent).toContain('Kelola seluruh proses bisnis dalam satu sistem yang terhubung');
  });

  it('should render both CTA buttons with proper styles and ARIA labels', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const ctaContainer = compiled.querySelector('.mt-6');
    const buttons = ctaContainer?.querySelectorAll('button') ?? [];
    expect(buttons.length).toBe(2);

    const videoButton = buttons[0];
    const aboutButton = buttons[1];

    expect(videoButton.textContent).toContain('Lihat Video');
    expect(videoButton.getAttribute('aria-label')).toBe('Tonton video demonstrasi Soficloud');

    expect(aboutButton.textContent).toContain('Kenali Soficloud');
    expect(aboutButton.getAttribute('aria-label')).toBe('Kenali lebih lanjut tentang Soficloud');
  });

  it('should emit videoClick output when "Lihat Video" button is clicked', () => {
    let emitted = false;
    component.videoClick.subscribe(() => {
      emitted = true;
    });

    const compiled = fixture.nativeElement as HTMLElement;
    const ctaContainer = compiled.querySelector('.mt-6');
    const videoButton = ctaContainer?.querySelectorAll('button')[0];
    videoButton?.click();

    expect(emitted).toBe(true);
  });

  it('should emit aboutClick and contactClick and navigate to /kenali-soficloud when "Kenali Soficloud" button is clicked', () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    let aboutEmitted = false;
    let contactEmitted = false;
    component.aboutClick.subscribe(() => {
      aboutEmitted = true;
    });
    component.contactClick.subscribe(() => {
      contactEmitted = true;
    });

    const compiled = fixture.nativeElement as HTMLElement;
    const ctaContainer = compiled.querySelector('.mt-6');
    const aboutButton = ctaContainer?.querySelectorAll('button')[1];
    aboutButton?.click();

    expect(aboutEmitted).toBe(true);
    expect(contactEmitted).toBe(true);
    expect(navigateSpy).toHaveBeenCalledWith(['/kenali-soficloud']);
  });

  it('should render the ambient background gradient layer without horizontal 1440px mask clipping and with bottom white fade transition', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const bgContainer = compiled.querySelector('[aria-hidden="true"].pointer-events-none');
    expect(bgContainer).toBeTruthy();
    expect(bgContainer?.classList.contains('-z-10')).toBe(true);
    expect(bgContainer?.classList.contains('overflow-hidden')).toBe(true);
    expect(bgContainer?.className).toContain('[mask-image:linear-gradient(');

    const ambientCanvas = bgContainer?.querySelector('.hero-ambient-canvas');
    expect(ambientCanvas).toBeTruthy();
    expect(ambientCanvas?.classList.contains('w-360')).toBe(true);
    expect(ambientCanvas?.classList.contains('overflow-hidden')).toBe(false);
    expect(ambientCanvas?.className).not.toContain('mask-image');

    const bottomFade = bgContainer?.querySelector('.hero-bottom-fade');
    expect(bottomFade).toBeTruthy();
    expect(bottomFade?.classList.contains('from-white')).toBe(true);
    expect(bottomFade?.classList.contains('to-transparent')).toBe(true);
  });

  it('should render the app-ui-mockup component', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const uiMockup = compiled.querySelector('app-ui-mockup');
    expect(uiMockup).toBeTruthy();
  });

  it('should include design enhancements like text-balance and play icon', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const h1 = compiled.querySelector('h1');
    expect(h1?.classList.contains('text-balance')).toBe(true);

    const videoButton = compiled.querySelectorAll('.mt-6 button')[0];
    const playIcon = videoButton?.querySelector('img');
    expect(playIcon).toBeTruthy();
    expect(playIcon?.getAttribute('aria-hidden')).toBe('true');
    expect(playIcon?.classList.contains('sm:hidden')).toBe(false);
  });

  it('should have responsive negative margin classes to underlap the navbar without sm:mt-0', () => {
    const hostEl = fixture.nativeElement as HTMLElement;
    expect(hostEl.classList.contains('-mt-[67px]')).toBe(true);
    expect(hostEl.classList.contains('sm:-mt-[73px]')).toBe(true);
    expect(hostEl.classList.contains('md:-mt-[77px]')).toBe(true);
    expect(hostEl.classList.contains('sm:mt-0')).toBe(false);
  });

  it('should have responsive top padding classes matching navbar height and vertical spacing', () => {
    const section = fixture.nativeElement.querySelector('section#hero');
    expect(section?.classList.contains('pt-25')).toBe(true);
    expect(section?.classList.contains('sm:pt-[137px]')).toBe(true);
    expect(section?.classList.contains('md:pt-[157px]')).toBe(true);
    expect(section?.classList.contains('lg:pt-[173px]')).toBe(true);
  });

  it('should use left-aligned editorial layout and stacked touch-friendly CTAs on mobile while centering on sm+', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const contentWrapper = compiled.querySelector('section#hero > div.max-w-7xl');
    expect(contentWrapper?.classList.contains('items-start')).toBe(true);
    expect(contentWrapper?.classList.contains('text-left')).toBe(true);
    expect(contentWrapper?.classList.contains('sm:items-center')).toBe(true);
    expect(contentWrapper?.classList.contains('sm:text-center')).toBe(true);

    const headlineSpans = compiled.querySelectorAll('h1 > span');
    expect(headlineSpans.length).toBe(2);
    expect(headlineSpans[0].classList.contains('inline')).toBe(true);
    expect(headlineSpans[0].classList.contains('sm:block')).toBe(true);
    expect(headlineSpans[1].classList.contains('inline')).toBe(true);
    expect(headlineSpans[1].classList.contains('sm:block')).toBe(true);
    expect(compiled.querySelector('h1')?.textContent).toContain('Untuk Bisnis');

    const ctaContainer = compiled.querySelector('.mt-6');
    expect(ctaContainer?.classList.contains('flex-col')).toBe(true);
    expect(ctaContainer?.classList.contains('sm:flex-row')).toBe(true);

    const buttons = ctaContainer?.querySelectorAll('button') ?? [];
    expect(buttons.length).toBe(2);
    for (const button of Array.from(buttons)) {
      expect(button.classList.contains('w-full')).toBe(true);
      expect(button.classList.contains('sm:w-auto')).toBe(true);
      expect(button.classList.contains('min-h-12')).toBe(true);
    }
  });
});
