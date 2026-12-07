import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ManufacturingControl5Hero } from './hero';

const ID_TRANSLATIONS = {
  MANUFACTURING_CONTROL_5: {
    HERO: {
      TITLE_LINE_1: 'Kendalikan Produksi',
      TITLE_LINE_2: 'Dari Struktur Produk',
      TITLE_LINE_3: 'Hingga Biaya',
      TITLE_LINE_4: 'Aktual',
      DESCRIPTION:
        'Kelola seluruh proses produksi, mulai dari perencanaan material dan kapasitas mesin hingga kualitas dan biaya produksi, dalam satu sistem terintegrasi dengan data yang dapat dipantau dan ditelusuri oleh setiap divisi.',
      BADGE_NUMBER: '05',
      BADGE_LABEL: 'MANUFACTURING & PRODUCTION CONTROL',
      ILLUSTRATION_ALT:
        'Ilustrasi lengan robot industri, ban berjalan dengan kotak produksi, dan roda gigi manufaktur SOFICloud',
    },
  },
};

const EN_TRANSLATIONS = {
  MANUFACTURING_CONTROL_5: {
    HERO: {
      TITLE_LINE_1: 'Control Production',
      TITLE_LINE_2: 'From Product Structure',
      TITLE_LINE_3: 'To Actual Costs',
      TITLE_LINE_4: '',
      DESCRIPTION:
        'Manage the entire production process, from material planning and machine capacity to production quality and costs, in one integrated system with data that can be monitored and traced by every division.',
      BADGE_NUMBER: '05',
      BADGE_LABEL: 'MANUFACTURING & PRODUCTION CONTROL',
      ILLUSTRATION_ALT:
        'Illustration of SOFICloud industrial robot arm, conveyor belt with production boxes, and manufacturing gears',
    },
  },
};

describe('ManufacturingControl5Hero', () => {
  let fixture: ComponentFixture<ManufacturingControl5Hero>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManufacturingControl5Hero],
      providers: [
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', ID_TRANSLATIONS);
    translateService.setTranslation('en', EN_TRANSLATIONS);
    translateService.use('id');

    fixture = TestBed.createComponent(ManufacturingControl5Hero);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the reference heading, description, and module badge', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('section#hero');
    const heading = compiled.querySelector('h1#manufacturing-control-5-hero-heading');
    const description = compiled.querySelector('p');
    const badge = compiled.querySelector('.manufacturing-control-5-hero-badge');

    expect(section?.getAttribute('aria-labelledby')).toBe('manufacturing-control-5-hero-heading');
    expect(heading?.querySelectorAll('span').length).toBe(4);
    expect(heading?.className).toContain('lg:text-[clamp(44px,4.44vw,64px)]');
    expect(heading?.textContent).toContain('Kendalikan Produksi');
    expect(heading?.textContent).toContain('Dari Struktur Produk');
    expect(heading?.textContent).toContain('Hingga Biaya');
    expect(heading?.textContent).toContain('Aktual');
    expect(description?.textContent?.trim()).toBe(
      ID_TRANSLATIONS.MANUFACTURING_CONTROL_5.HERO.DESCRIPTION,
    );
    expect(compiled.textContent).toContain('05');
    expect(compiled.textContent).toContain('MANUFACTURING & PRODUCTION CONTROL');
    expect(badge).toBeTruthy();
  });

  it('should compose the manufacturing illustration from the four correctly layered assets', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const illustration = compiled.querySelector('.manufacturing-control-5-hero-illustration');
    const images = Array.from(illustration?.querySelectorAll('img') ?? []);

    expect(illustration?.getAttribute('role')).toBe('img');
    expect(illustration?.getAttribute('aria-label')).toBe(
      ID_TRANSLATIONS.MANUFACTURING_CONTROL_5.HERO.ILLUSTRATION_ALT,
    );
    expect(images.map((image) => image.getAttribute('ngSrc'))).toEqual([
      '/images/landing/features/5/Group 9643.svg',
      '/images/landing/features/5/Group 9644.svg',
      '/images/landing/features/5/Group 9645.svg',
      '/images/landing/features/5/Group 9646.svg',
    ]);
    expect(
      images.map((image) => [image.getAttribute('width'), image.getAttribute('height')]),
    ).toEqual([
      ['581', '461'],
      ['311', '134'],
      ['209', '209'],
      ['116', '116'],
    ]);
    expect(images.every((image) => image.getAttribute('alt') === '')).toBe(true);
    expect(images.every((image) => image.getAttribute('aria-hidden') === 'true')).toBe(true);
    expect(images[0].getAttribute('fetchpriority')).toBe('high');
    expect(images[1].getAttribute('loading')).toBe('eager');
    expect(images[2].getAttribute('loading')).toBe('eager');
    expect(images[3].getAttribute('loading')).toBe('eager');
  });

  it('should match the Figma gradient, desktop height, and layer positioning classes', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const background = compiled.querySelector('.manufacturing-control-5-hero-background');
    const illustration = compiled.querySelector('.manufacturing-control-5-hero-illustration');
    const layers = [
      compiled.querySelector('.manufacturing-control-5-conveyor'),
      compiled.querySelector('.manufacturing-control-5-boxes'),
      compiled.querySelector('.manufacturing-control-5-gear-large'),
      compiled.querySelector('.manufacturing-control-5-gear-small'),
    ];

    expect(background?.className).toContain(
      'bg-[linear-gradient(180deg,#FDF1F1_-5.61%,#F7BABB_111.68%)]',
    );
    expect(background?.className).toContain('lg:min-h-[690px]');
    expect(illustration?.className).toContain('aspect-[546/531]');
    expect(illustration?.className).toContain('max-w-[546px]');
    expect(layers.every(Boolean)).toBe(true);

    const [conveyor, boxes, gearLarge, gearSmall] = layers as HTMLElement[];
    expect(conveyor.classList.contains('top-[11.8%]')).toBe(true);
    expect(conveyor.classList.contains('left-[5.3%]')).toBe(true);
    expect(conveyor.classList.contains('w-[94.6%]')).toBe(true);
    expect(boxes.classList.contains('top-[40.9%]')).toBe(true);
    expect(boxes.classList.contains('left-[44.3%]')).toBe(true);
    expect(boxes.classList.contains('w-[52.1%]')).toBe(true);
    expect(gearLarge.classList.contains('top-[7.1%]')).toBe(true);
    expect(gearLarge.classList.contains('left-[46.8%]')).toBe(true);
    expect(gearLarge.classList.contains('w-[34%]')).toBe(true);
    expect(gearSmall.classList.contains('top-[20.3%]')).toBe(true);
    expect(gearSmall.classList.contains('left-[71.6%]')).toBe(true);
    expect(gearSmall.classList.contains('w-[18.9%]')).toBe(true);
  });

  it('should localize all hero copy and illustration text when switching to English', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const heading = compiled.querySelector('h1');
    const description = compiled.querySelector('p');
    const illustration = compiled.querySelector('.manufacturing-control-5-hero-illustration');

    expect(heading?.querySelectorAll('span').length).toBe(3);
    expect(heading?.className).toContain('lg:text-[clamp(34px,3.6vw,52px)]');
    expect(heading?.textContent).toContain('Control Production');
    expect(heading?.textContent).toContain('From Product Structure');
    expect(heading?.textContent).toContain('To Actual Costs');
    expect(description?.textContent?.trim()).toBe(
      EN_TRANSLATIONS.MANUFACTURING_CONTROL_5.HERO.DESCRIPTION,
    );
    expect(compiled.textContent).toContain('MANUFACTURING & PRODUCTION CONTROL');
    expect(illustration?.getAttribute('aria-label')).toBe(
      EN_TRANSLATIONS.MANUFACTURING_CONTROL_5.HERO.ILLUSTRATION_ALT,
    );
  });
});
