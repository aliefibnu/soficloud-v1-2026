import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { Hero } from './hero';

describe('ProcurementManagement3 Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      PROCUREMENT_MANAGEMENT_3: {
        HERO: {
          TITLE_LINE_1: 'Smarter',
          TITLE_LINE_2: 'Procurement. Better',
          TITLE_LINE_3: 'Sourcing, Stronger',
          TITLE_LINE_4: 'Control',
          DESCRIPTION:
            'SOFICloud menghubungkan kebutuhan material, supplier sourcing, Purchase Order, receiving, Supplier Invoice hingga pembayaran dalam satu alur Procurement yang terintegrasi, terukur dan mudah ditelusuri.',
          BADGE_NUMBER: '03',
          BADGE_LABEL: 'Procurement & Vendor Management',
          ILLUSTRATION_ALT:
            'Ilustrasi layar analitik pengadaan, grafik batang dan garis, serta diagram donat SOFICloud',
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the hero component', () => {
    expect(component).toBeTruthy();
  });

  it('should render a single h1 heading with all 4 lines, Inter font, and extrabold weight', () => {
    const headings = fixture.debugElement.queryAll(By.css('h1'));
    expect(headings.length).toBe(1);

    const heading = headings[0].nativeElement as HTMLHeadingElement;
    expect(heading.textContent).toContain('Smarter');
    expect(heading.textContent).toContain('Procurement. Better');
    expect(heading.textContent).toContain('Sourcing, Stronger');
    expect(heading.textContent).toContain('Control');
    expect(heading.classList.contains('font-inter')).toBe(true);
    expect(heading.classList.contains('font-extrabold')).toBe(true);
  });

  it('should render the description paragraph with DM Sans font', () => {
    const paragraph = fixture.debugElement.query(By.css('p')).nativeElement as HTMLParagraphElement;
    expect(paragraph.textContent).toContain(
      'SOFICloud menghubungkan kebutuhan material, supplier sourcing, Purchase Order, receiving, Supplier Invoice hingga pembayaran',
    );
    expect(paragraph.classList.contains('font-dm-sans')).toBe(true);
  });

  it('should render the static module badge with number, label, and gradient background', () => {
    const badgeText = fixture.debugElement.nativeElement.textContent;
    expect(badgeText).toContain('03');
    expect(badgeText).toContain('Procurement & Vendor Management');

    const badge = fixture.debugElement.query(By.css('.rounded-lg'));
    expect(badge).toBeTruthy();
    expect(badge.nativeElement.style.background).toContain('linear-gradient');
  });

  it('should apply the full-bleed linear-gradient background and rounded bottom corners', () => {
    const banner = fixture.debugElement.query(By.css('section > div'));
    expect(banner).toBeTruthy();
    expect(banner.nativeElement.style.background).toContain('linear-gradient');
    expect(banner.nativeElement.style.background).toContain('rgb(200, 220, 221)');
    expect(banner.nativeElement.style.background).toContain('rgb(201, 221, 222)');
    expect(banner.nativeElement.className).toContain('rounded-b-');
  });

  it('should render all 3 SVG illustration layers with proper accessibility and LCP attributes', () => {
    const images = fixture.debugElement.queryAll(By.css('img'));
    expect(images.length).toBe(3);

    const monitor = images.find((img) =>
      img.nativeElement.getAttribute('src')?.includes('Group 10263.svg'),
    );
    const barChartCard = images.find((img) =>
      img.nativeElement.getAttribute('src')?.includes('Group 9639.svg'),
    );
    const donutChartCard = images.find((img) =>
      img.nativeElement.getAttribute('src')?.includes('Group 9641.svg'),
    );

    expect(monitor).toBeTruthy();
    expect(monitor?.nativeElement.getAttribute('alt')).toBe(
      'Ilustrasi layar analitik pengadaan, grafik batang dan garis, serta diagram donat SOFICloud',
    );
    expect(monitor?.nativeElement.getAttribute('fetchpriority')).toBe('high');
    expect(monitor?.nativeElement.getAttribute('draggable')).toBe('false');

    expect(barChartCard).toBeTruthy();
    expect(barChartCard?.nativeElement.getAttribute('alt')).toBe('');
    expect(barChartCard?.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(barChartCard?.nativeElement.getAttribute('draggable')).toBe('false');

    expect(donutChartCard).toBeTruthy();
    expect(donutChartCard?.nativeElement.getAttribute('alt')).toBe('');
    expect(donutChartCard?.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(donutChartCard?.nativeElement.getAttribute('draggable')).toBe('false');
  });

  it('should allow text selection on the typography column', () => {
    const textCol = fixture.debugElement.query(By.css('.select-text'));
    expect(textCol).toBeTruthy();
  });

  it('should position the 3 illustration layers proportionally inside the stage', () => {
    const layers = fixture.debugElement.queryAll(By.css('.hero-illustration .hero-layer'));
    expect(layers.length).toBe(3);

    const expectedLayouts = [
      { left: 'left-[1.6%]', top: 'top-0', width: 'w-[85%]', imgWidth: '640', imgHeight: '455' },
      { left: 'left-[62.8%]', top: 'top-[16.4%]', width: 'w-[37.2%]', imgWidth: '284', imgHeight: '190' },
      { left: 'left-0', top: 'top-[48.7%]', width: 'w-[23.5%]', imgWidth: '183', imgHeight: '123' },
    ];

    layers.forEach((layerDe, index) => {
      const layerEl = layerDe.nativeElement as HTMLElement;
      const imgEl = layerEl.querySelector('img') as HTMLImageElement;
      const expected = expectedLayouts[index];

      expect(layerEl.classList.contains(expected.left)).toBe(true);
      expect(layerEl.classList.contains(expected.top)).toBe(true);
      expect(layerEl.classList.contains(expected.width)).toBe(true);
      expect(layerEl.classList.contains('translate-0')).toBe(true);
      expect(layerEl.classList.contains('rotate-0')).toBe(true);
      expect(layerEl.classList.contains('scale-100')).toBe(true);

      expect(imgEl.getAttribute('width')).toBe(expected.imgWidth);
      expect(imgEl.getAttribute('height')).toBe(expected.imgHeight);
    });
  });
});
