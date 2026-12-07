import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { LandingAnchorService } from '../../../systems/lib/landing-anchor.service';
import { Features } from './features';

describe('Features', () => {
  let component: Features;
  let fixture: ComponentFixture<Features>;
  let translateService: TranslateService;
  let anchorService: LandingAnchorService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Features],
      providers: [
        provideRouter([
          { path: 'fitur/manajemen-keuangan', component: Features },
          { path: 'fitur/manajemen-penjualan', component: Features },
          { path: 'fitur/manajemen-pengadaan', component: Features },
          { path: 'fitur/manajemen-persediaan', component: Features },
          { path: 'fitur/kontrol-manufaktur', component: Features },
        ]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    anchorService = TestBed.inject(LandingAnchorService);
    router = TestBed.inject(Router);
    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      FEATURES: {
        HEADING: '9 Fitur Utama SOFICloud',
        SUBTITLE:
          'Kapabilitas yang saling terhubung untuk menjalankan proses operasional dan menghasilkan informasi management yang konsisten.',
        CTA_LEARN_MORE: 'Pelajari Selengkapnya',
        CARDS: {
          FINANCIAL: {
            TITLE: 'Manajemen Keuangan &\nAkuntansi',
            DESC: 'Kelola proses keuangan dan accounting dari transaksi operasional hingga laporan keuangan, cash control, cost analysis dan management insight.',
          },
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(Features);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the features component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the main section heading and subtitle', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const heading = compiled.querySelector('#features-heading');
    expect(heading).toBeTruthy();
    expect(heading?.textContent?.trim()).toBe('9 Fitur Utama SOFICloud');

    const subtitle = compiled.querySelector('p');
    expect(subtitle?.textContent).toContain('Kapabilitas yang saling terhubung');
  });

  it('should render exactly 9 feature cards', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const articles = compiled.querySelectorAll('article');
    expect(articles.length).toBe(9);
  });

  it('should render correct title and full-width button on the first card without description paragraphs', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const firstTitle = compiled.querySelector('article h3');
    expect(firstTitle?.textContent?.trim()).toBe('Manajemen Keuangan &\nAkuntansi');
    expect(firstTitle?.classList.contains('text-[#202144]')).toBe(true);
    expect(firstTitle?.classList.contains('items-center')).toBe(true);
    expect(firstTitle?.classList.contains('justify-center')).toBe(true);
    expect(firstTitle?.classList.contains('text-center')).toBe(true);

    const firstBtn = compiled.querySelector('article a');
    expect(firstBtn?.textContent).toContain('Pelajari Selengkapnya');
    expect(firstBtn?.querySelector('.sr-only')?.textContent).toContain(
      'Manajemen Keuangan &\nAkuntansi',
    );
    expect(firstBtn?.getAttribute('href')).toBe('/fitur/manajemen-keuangan');
    expect(firstBtn?.classList.contains('w-full')).toBe(true);

    const cardParagraphs = compiled.querySelectorAll('article p');
    expect(cardParagraphs.length).toBe(0);
  });

  it('should link the first five feature cards to their pages and keep #contact anchor behavior for remaining cards', async () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('article a')) as HTMLAnchorElement[];
    expect(links.length).toBe(9);

    const anchorSpy = vi
      .spyOn(anchorService, 'navigateOrScrollToAnchor')
      .mockImplementation(() => {});

    expect(links[0].getAttribute('href')).toBe('/fitur/manajemen-keuangan');
    links[0].click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/manajemen-keuangan');
    expect(anchorSpy).not.toHaveBeenCalled();

    expect(links[1].getAttribute('href')).toBe('/fitur/manajemen-penjualan');
    links[1].click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/manajemen-penjualan');
    expect(anchorSpy).not.toHaveBeenCalled();

    expect(links[2].getAttribute('href')).toBe('/fitur/manajemen-pengadaan');
    links[2].click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/manajemen-pengadaan');
    expect(anchorSpy).not.toHaveBeenCalled();

    expect(links[3].getAttribute('href')).toBe('/fitur/manajemen-persediaan');
    links[3].click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/manajemen-persediaan');
    expect(anchorSpy).not.toHaveBeenCalled();

    expect(links[4].getAttribute('href')).toBe('/fitur/kontrol-manufaktur');
    links[4].click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/kontrol-manufaktur');
    expect(anchorSpy).not.toHaveBeenCalled();

    for (const link of links.slice(5)) {
      expect(link.getAttribute('href')).toBe('#contact');
    }

    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    links[5].dispatchEvent(clickEvent);
    expect(anchorSpy).toHaveBeenCalledWith('contact', clickEvent, true, true);
  });

  it('should update hoveredCard state when setHoveredCard is called', () => {
    expect(component.hoveredCard()).toBeNull();
    component.setHoveredCard(1);
    expect(component.hoveredCard()).toBe(1);
    component.setHoveredCard(5);
    expect(component.hoveredCard()).toBe(5);
    component.setHoveredCard(null);
    expect(component.hoveredCard()).toBeNull();
  });

  it('should ensure all bottom-anchored layers use origin-bottom and no upward translateY', () => {
    for (const card of component.cards) {
      const bottomLayers = card.layers.filter((l) => l.bottomPct !== undefined);
      expect(bottomLayers.length).toBeGreaterThan(0);
      for (const layer of bottomLayers) {
        expect(layer.hoverClass).toContain('origin-bottom');
        expect(layer.hoverClass).not.toContain('-translate-y');
      }
    }
  });

  it('should apply Figma counter-rotation only on the first card clipboard and magnifying glass layers', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const articles = Array.from(compiled.querySelectorAll('article'));

    const firstCardImgs = Array.from(articles[0].querySelectorAll('.feature-layer img')) as HTMLImageElement[];
    expect(firstCardImgs.length).toBe(3);
    expect(firstCardImgs[0].style.rotate).toBe('-16.5deg');
    expect(firstCardImgs[1].style.rotate).toBe('-18deg');
    expect(firstCardImgs[2].style.rotate).toBe('');

    for (const article of articles.slice(1)) {
      const imgs = Array.from(article.querySelectorAll('.feature-layer img')) as HTMLImageElement[];
      expect(imgs.length).toBeGreaterThan(0);
      for (const img of imgs) {
        expect(img.style.rotate).toBe('');
      }
    }
  });
});
