import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { InventoryManagement4Hero } from './hero';

const ID_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    HERO: {
      TITLE_LINE_1: 'Persediaan Cerdas',
      TITLE_LINE_2: 'Gudang Lebih Pintar',
      TITLE_LINE_3: 'Visibilitas Stok',
      TITLE_LINE_4: 'Menyeluruh',
      DESCRIPTION:
        'SOFICloud menghubungkan receiving, storage location, stock availability, internal movement, picking dan shipment dalam satu proses Inventory & Warehouse yang terintegrasi, akurat dan mudah ditelusuri.',
      BADGE_NUMBER: '04',
      BADGE_LABEL: 'Manajemen Persediaan & Gudang',
      ILLUSTRATION_ALT: 'Ilustrasi clipboard persediaan SOFICloud dengan kotak stok dan pensil',
    },
  },
};

const EN_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    HERO: {
      TITLE_LINE_1: 'Intelligent',
      TITLE_LINE_2: 'Inventory Smarter',
      TITLE_LINE_3: 'Warehouse',
      TITLE_LINE_4: 'Full Stock Visibility',
      DESCRIPTION:
        'SOFICloud connects receiving, storage locations, stock availability, internal movements, picking, and shipments in one integrated, accurate, and traceable Inventory & Warehouse process.',
      BADGE_NUMBER: '04',
      BADGE_LABEL: 'Inventory & Warehouse Management',
      ILLUSTRATION_ALT: 'SOFICloud inventory clipboard with stock boxes and a pencil',
    },
  },
};

describe('InventoryManagement4Hero', () => {
  let fixture: ComponentFixture<InventoryManagement4Hero>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryManagement4Hero],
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

    fixture = TestBed.createComponent(InventoryManagement4Hero);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the reference heading, description, and module badge', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('section#hero');
    const heading = compiled.querySelector('h1#inventory-management-4-hero-heading');
    const description = compiled.querySelector('p');
    const badge = compiled.querySelector('.inventory-management-4-hero-badge');

    expect(section?.getAttribute('aria-labelledby')).toBe('inventory-management-4-hero-heading');
    expect(heading?.textContent).toContain('Persediaan Cerdas');
    expect(heading?.textContent).toContain('Gudang Lebih Pintar');
    expect(heading?.textContent).toContain('Visibilitas Stok');
    expect(heading?.textContent).toContain('Menyeluruh');
    expect(description?.textContent?.trim()).toBe(
      ID_TRANSLATIONS.INVENTORY_MANAGEMENT_4.HERO.DESCRIPTION,
    );
    expect(compiled.textContent).toContain('04');
    expect(compiled.textContent).toContain('Manajemen Persediaan & Gudang');
    expect(badge).toBeTruthy();
  });

  it('should compose the inventory illustration from the three correctly layered assets', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const illustration = compiled.querySelector('.inventory-management-4-hero-illustration');
    const images = Array.from(illustration?.querySelectorAll('img') ?? []);

    expect(illustration?.getAttribute('role')).toBe('img');
    expect(illustration?.getAttribute('aria-label')).toBe(
      ID_TRANSLATIONS.INVENTORY_MANAGEMENT_4.HERO.ILLUSTRATION_ALT,
    );
    expect(images.map((image) => image.getAttribute('ngSrc'))).toEqual([
      '/images/landing/features/4/Group 10269.svg',
      '/images/landing/features/4/Group 9416.svg',
      '/images/landing/features/4/Group 9417.svg',
    ]);
    expect(
      images.map((image) => [image.getAttribute('width'), image.getAttribute('height')]),
    ).toEqual([
      ['220', '355'],
      ['461', '630'],
      ['260', '209'],
    ]);
    expect(images.every((image) => image.getAttribute('alt') === '')).toBe(true);
    expect(images[1].getAttribute('fetchpriority')).toBe('high');
    expect(images[0].getAttribute('loading')).toBe('eager');
    expect(images[2].getAttribute('loading')).toBe('eager');
  });

  it('should match the reference desktop color and two-column layout hooks', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const background = compiled.querySelector('.inventory-management-4-hero-background');
    const illustration = compiled.querySelector('.inventory-management-4-hero-illustration');
    const layers = [
      compiled.querySelector('.inventory-management-4-boxes'),
      compiled.querySelector('.inventory-management-4-clipboard'),
      compiled.querySelector('.inventory-management-4-pencil'),
    ];

    expect(background?.className).toContain(
      'bg-[linear-gradient(166.99deg,#defcfc_-7.22%,#1eebeb_140.68%)]',
    );
    expect(background?.className).toContain('lg:min-h-[690px]');
    expect(illustration?.className).toContain('aspect-[546/531]');
    expect(illustration?.className).toContain('max-w-[546px]');
    expect(layers.every(Boolean)).toBe(true);

    const [boxes, clipboard, pencil] = layers as HTMLElement[];
    expect(boxes.classList.contains('top-[19.7%]')).toBe(true);
    expect(boxes.classList.contains('left-[-5.5%]')).toBe(true);
    expect(boxes.classList.contains('w-[37%]')).toBe(true);
    expect(boxes.classList.contains('max-sm:left-[-5%]')).toBe(true);
    expect(boxes.classList.contains('max-sm:w-[38%]')).toBe(true);
    expect(clipboard.classList.contains('top-[-4.5%]')).toBe(true);
    expect(clipboard.classList.contains('left-[17.8%]')).toBe(true);
    expect(clipboard.classList.contains('w-[75%]')).toBe(true);
    expect(clipboard.classList.contains('max-sm:left-[17%]')).toBe(true);
    expect(pencil.classList.contains('top-[29.5%]')).toBe(true);
    expect(pencil.classList.contains('left-[67.5%]')).toBe(true);
    expect(pencil.classList.contains('w-[43.6%]')).toBe(true);
    expect(pencil.classList.contains('max-sm:left-[67%]')).toBe(true);
    expect(pencil.classList.contains('max-sm:w-[35%]')).toBe(true);
  });

  it('should localize all hero copy and illustration text when switching to English', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const heading = compiled.querySelector('h1');
    const description = compiled.querySelector('p');
    const illustration = compiled.querySelector('.inventory-management-4-hero-illustration');

    expect(heading?.textContent).toContain('Intelligent');
    expect(heading?.textContent).toContain('Inventory Smarter');
    expect(heading?.textContent).toContain('Warehouse');
    expect(heading?.textContent).toContain('Full Stock Visibility');
    expect(description?.textContent?.trim()).toBe(
      EN_TRANSLATIONS.INVENTORY_MANAGEMENT_4.HERO.DESCRIPTION,
    );
    expect(compiled.textContent).toContain('Inventory & Warehouse Management');
    expect(illustration?.getAttribute('aria-label')).toBe(
      EN_TRANSLATIONS.INVENTORY_MANAGEMENT_4.HERO.ILLUSTRATION_ALT,
    );
  });
});
