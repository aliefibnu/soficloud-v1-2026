import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { InventoryManagement4FurtherControl } from './further-control';

describe('InventoryManagement4FurtherControl', () => {
  let fixture: ComponentFixture<InventoryManagement4FurtherControl>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryManagement4FurtherControl],
      providers: [provideTranslateService({ fallbackLang: 'en', lang: 'en' })],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('en', {
      INVENTORY_MANAGEMENT_4: {
        FURTHER_CONTROL: {
          TITLE: 'Deeper Control for Every Item and Its Movement',
          SUBTITLE: 'Ten capabilities for inventory and warehouse operations.',
          CARDS: {
            MULTI_WAREHOUSE: {
              TITLE: 'Multi-Warehouse & Multi-Location Inventory',
              DESCRIPTION: 'Monitor inventory across warehouses.',
            },
            ADVANCED_BIN: {
              TITLE: 'Advanced Bin / Rack Location Management',
              DESCRIPTION: 'Locate items precisely.',
            },
            BARCODE_DRIVEN: {
              TITLE: 'Barcode-Driven Receiving, Put-Away & Picking',
              DESCRIPTION: 'Scan items and locations.',
            },
            SERIAL_NUMBER: {
              TITLE: 'Serial Number Traceability',
              DESCRIPTION: 'Trace every unit.',
            },
            AVAILABILITY: {
              TITLE: 'Inventory Availability & Allocation Control',
              DESCRIPTION: 'See available inventory.',
            },
            MINIMUM_STOCK: {
              TITLE: 'Minimum Stock & Replenishment Planning',
              DESCRIPTION: 'Plan replenishment.',
            },
            STOCK_TRANSFER: {
              TITLE: 'Stock Transfer & Internal Movement Control',
              DESCRIPTION: 'Track internal movement.',
            },
            CYCLE_COUNT: {
              TITLE: 'Cycle Count, Stock Opname & Adjustment',
              DESCRIPTION: 'Keep stock accurate.',
            },
            INVENTORY_AGING: {
              TITLE: 'Inventory Aging, Movement & Stock Analysis',
              DESCRIPTION: 'Analyze stock movement.',
            },
            END_TO_END: {
              TITLE: 'End-to-End Tracking & Warehouse Dashboard',
              DESCRIPTION: 'Connect warehouse activities.',
            },
          },
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(InventoryManagement4FurtherControl);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('renders the section heading and all ten capability cards in order', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('section#further-control');
    const cards = Array.from(compiled.querySelectorAll('article.further-control-card'));
    const images = Array.from(compiled.querySelectorAll('img.further-control-card-illustration'));
    const barcodeCard = compiled.querySelector<HTMLElement>(
      'article.further-control-card[data-capability="barcode-driven"]',
    );

    expect(section?.getAttribute('aria-labelledby')).toBe('further-control-heading');
    expect(compiled.querySelector('h2')?.textContent).toContain('Deeper Control');
    expect(cards).toHaveLength(10);
    expect(barcodeCard?.querySelector('h3')?.textContent).toContain(
      'Barcode-Driven Receiving, Put-Away & Picking',
    );
    expect(barcodeCard?.querySelector('p')?.textContent).toContain('Scan items and locations.');
    expect(barcodeCard?.querySelector('img')?.getAttribute('width')).toBe('295');
    expect(barcodeCard?.querySelector('img')?.getAttribute('height')).toBe('165');
    expect(images.map((image) => image.getAttribute('src'))).toEqual([
      '/images/landing/features/4/multi-warehouse.svg',
      '/images/landing/features/4/advanced-bin.svg',
      '/images/landing/features/4/barcode-driven.svg',
      '/images/landing/features/4/serial-number.svg',
      '/images/landing/features/4/inventory-availability.svg',
      '/images/landing/features/4/minimum-stock.svg',
      '/images/landing/features/4/stock-transfer.svg',
      '/images/landing/features/4/cycle-count.svg',
      '/images/landing/features/4/inventory-aging.svg',
      '/images/landing/features/4/end-to-end.svg',
    ]);
    expect(images.every((image) => image.getAttribute('alt') === '')).toBe(true);
    expect(cards[0].querySelector('h3')?.textContent).toContain('Multi-Warehouse');
    expect(cards[9].querySelector('h3')?.textContent).toContain('End-to-End Tracking');
  });
});
