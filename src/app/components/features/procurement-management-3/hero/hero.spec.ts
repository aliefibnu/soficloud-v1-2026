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
          TITLE_LINE_1: 'Pengadaan Lebih',
          TITLE_LINE_2: 'Cerdas. Pemilihan',
          TITLE_LINE_3: 'Vendor Lebih Baik,',
          TITLE_LINE_4: 'Kontrol Lebih Kuat',
          DESCRIPTION:
            'SOFICloud menghubungkan kebutuhan material, supplier sourcing, Purchase Order, receiving, Supplier Invoice hingga pembayaran dalam satu alur Procurement yang terintegrasi, terukur dan mudah ditelusuri.',
          BADGE_NUMBER: '03',
          BADGE_LABEL: 'Procurement & Vendor Management',
          ILLUSTRATION_ALT:
            'Ilustrasi layar analitik pengadaan, grafik batang dan garis, serta diagram donat SOFICloud',
        },
      },
    });
    translateService.setTranslation('en', {
      PROCUREMENT_MANAGEMENT_3: {
        HERO: {
          TITLE_LINE_1: 'Smarter',
          TITLE_LINE_2: 'Procurement. Better',
          TITLE_LINE_3: 'Sourcing, Stronger',
          TITLE_LINE_4: 'Control',
          DESCRIPTION:
            'SOFICloud connects material requirements, supplier sourcing, Purchase Orders, receiving, and Supplier Invoices through to payment in one integrated, measurable, and traceable procurement flow.',
          BADGE_NUMBER: '03',
          BADGE_LABEL: 'Procurement & Vendor Management',
          ILLUSTRATION_ALT:
            'Illustration of SOFICloud procurement analytics monitor, bar and line charts, and donut chart',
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

  it('should render a single h1 heading with all 4 localized Indonesian lines, Inter font, and extrabold weight', () => {
    const headings = fixture.debugElement.queryAll(By.css('h1'));
    expect(headings.length).toBe(1);

    const heading = headings[0].nativeElement as HTMLHeadingElement;
    expect(heading.textContent).toContain('Pengadaan Lebih');
    expect(heading.textContent).toContain('Cerdas. Pemilihan');
    expect(heading.textContent).toContain('Vendor Lebih Baik,');
    expect(heading.textContent).toContain('Kontrol Lebih Kuat');
    expect(heading.classList.contains('font-inter')).toBe(true);
    expect(heading.classList.contains('font-extrabold')).toBe(true);
    expect(heading.classList.contains('lg:text-[clamp(44px,4.44vw,64px)]')).toBe(true);
    expect(heading.classList.contains('leading-[1.2]')).toBe(true);
  });

  it('should render distinct localized titles when switching from Indonesian to English', async () => {
    const heading = fixture.debugElement.query(By.css('h1')).nativeElement as HTMLHeadingElement;
    const indonesianTitle = heading.textContent?.trim();

    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(heading.textContent).toContain('Smarter');
    expect(heading.textContent).toContain('Procurement. Better');
    expect(heading.textContent).toContain('Sourcing, Stronger');
    expect(heading.textContent).toContain('Control');
    expect(heading.textContent?.trim()).not.toBe(indonesianTitle);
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

  it('should match the financial-management-1 column widths and illustration stage dimensions', () => {
    const textCol = fixture.debugElement.query(By.css('.select-text'))?.nativeElement as HTMLElement;
    expect(textCol).toBeTruthy();
    expect(textCol.classList.contains('lg:w-[54%]')).toBe(true);
    expect(textCol.classList.contains('xl:w-[53%]')).toBe(true);

    const stage = fixture.debugElement.query(By.css('.hero-illustration'))?.nativeElement as HTMLElement;
    expect(stage).toBeTruthy();
    expect(stage.classList.contains('max-w-85')).toBe(true);
    expect(stage.classList.contains('sm:max-w-105')).toBe(true);
    expect(stage.classList.contains('lg:max-w-120')).toBe(true);
    expect(stage.classList.contains('xl:max-w-136.5')).toBe(true);
    expect(stage.classList.contains('aspect-546/531')).toBe(true);

    const illustrationCol = stage.parentElement as HTMLElement;
    expect(illustrationCol.classList.contains('lg:w-[46%]')).toBe(true);
    expect(illustrationCol.classList.contains('xl:w-[47%]')).toBe(true);
  });

  it('should position the 3 illustration layers proportionally inside the 546x531 stage', () => {
    const layers = fixture.debugElement.queryAll(By.css('.hero-illustration .hero-layer'));
    expect(layers.length).toBe(3);

    const expectedLayouts = [
      { left: 'left-[1.6%]', top: 'top-[18.9%]', width: 'w-[85%]', imgWidth: '640', imgHeight: '455' },
      { left: 'left-[62.8%]', top: 'top-[29.5%]', width: 'w-[37.2%]', imgWidth: '284', imgHeight: '190' },
      { left: 'left-0', top: 'top-[50.3%]', width: 'w-[23.5%]', imgWidth: '183', imgHeight: '123' },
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
