import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ManufacturingComp1 } from './manufacturing-comp-1';

const ID_TRANSLATIONS = {
  MANUFACTURING_CONTROL_5: {
    MANUFACTURING_COMP_1: {
      TITLE: 'Data produksi membawa\ndampak sampai laporan keuangan',
      SUBTITLE:
        'Demand, material, aktivitas produksi, nilai persediaan, dan biaya tetap terhubung melalui transaksi antarbagian.',
      CARDS: {
        SALES: {
          TITLE: 'Sales',
          DESCRIPTION: 'Demand dan kebutuhan pemenuhan',
        },
        PROCUREMENT: {
          TITLE: 'Procurement',
          DESCRIPTION: 'Shortage dan pembelian material',
        },
        INVENTORY_WAREHOUSE: {
          TITLE: 'Inventory & Warehouse',
          DESCRIPTION: 'Issue, return, WIP, dan finished goods',
        },
        QUALITY: {
          TITLE: 'Quality',
          DESCRIPTION: 'Hasil pemeriksaan, loss, dan lot',
        },
        FINANCIAL_MANAGEMENT: {
          TITLE: 'Financial Management',
          DESCRIPTION: 'Jurnal, valuasi, HPP, dan profitabilitas',
        },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  MANUFACTURING_CONTROL_5: {
    MANUFACTURING_COMP_1: {
      TITLE: 'Production data carries\nimpact through to financial reports',
      SUBTITLE:
        'Demand, materials, production activities, inventory values, and costs stay connected through cross-departmental transactions.',
      CARDS: {
        SALES: {
          TITLE: 'Sales',
          DESCRIPTION: 'Demand and fulfillment requirements',
        },
        PROCUREMENT: {
          TITLE: 'Procurement',
          DESCRIPTION: 'Shortages and material purchasing',
        },
        INVENTORY_WAREHOUSE: {
          TITLE: 'Inventory & Warehouse',
          DESCRIPTION: 'Issue, return, WIP, and finished goods',
        },
        QUALITY: {
          TITLE: 'Quality',
          DESCRIPTION: 'Inspection results, loss, and lots',
        },
        FINANCIAL_MANAGEMENT: {
          TITLE: 'Financial Management',
          DESCRIPTION: 'Journals, valuation, COGS, and profitability',
        },
      },
    },
  },
};

describe('ManufacturingComp1', () => {
  let fixture: ComponentFixture<ManufacturingComp1>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManufacturingComp1],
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

    fixture = TestBed.createComponent(ManufacturingComp1);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the centered heading and subtitle with accessible labelling', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('section#manufacturing-financial-impact');
    const heading = compiled.querySelector('h2#manufacturing-comp-1-heading');
    const subtitle = compiled.querySelector('header p');

    expect(section?.getAttribute('aria-labelledby')).toBe('manufacturing-comp-1-heading');
    expect(heading?.textContent?.trim()).toBe(
      ID_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.TITLE,
    );
    expect(subtitle?.textContent?.trim()).toBe(
      ID_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.SUBTITLE,
    );
  });

  it('should render all five impact cards in order with the reference 2px #0162EF border', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const grid = compiled.querySelector('.manufacturing-comp-1-grid');
    const cards = Array.from(compiled.querySelectorAll('article.manufacturing-comp-1-card'));

    expect(grid?.className).toContain('lg:grid-cols-5');
    expect(cards.length).toBe(5);

    const expected = [
      ['sales', 'Sales', 'Demand dan kebutuhan pemenuhan'],
      ['procurement', 'Procurement', 'Shortage dan pembelian material'],
      ['inventory-warehouse', 'Inventory & Warehouse', 'Issue, return, WIP, dan finished goods'],
      ['quality', 'Quality', 'Hasil pemeriksaan, loss, dan lot'],
      ['financial-management', 'Financial Management', 'Jurnal, valuasi, HPP, dan profitabilitas'],
    ];

    cards.forEach((card, index) => {
      const [id, title, description] = expected[index];
      expect(card.getAttribute('data-impact-card')).toBe(id);
      expect(card.classList.contains('border-2')).toBe(true);
      expect(card.classList.contains('border-[#0162EF]')).toBe(true);
      expect(card.classList.contains('bg-[#FDFDFD]')).toBe(true);
      expect(card.classList.contains('min-h-[100px]')).toBe(true);
      expect(card.querySelector('h3')?.textContent?.trim()).toBe(title);
      expect(card.querySelector('p')?.textContent?.trim()).toBe(description);
    });
  });

  it('should localize heading, subtitle, and card copy when switching to English', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const heading = compiled.querySelector('h2#manufacturing-comp-1-heading');
    const subtitle = compiled.querySelector('header p');
    const cards = Array.from(compiled.querySelectorAll('article.manufacturing-comp-1-card'));

    expect(heading?.textContent?.trim()).toBe(
      EN_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.TITLE,
    );
    expect(subtitle?.textContent?.trim()).toBe(
      EN_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.SUBTITLE,
    );
    expect(cards[0].querySelector('p')?.textContent?.trim()).toBe(
      'Demand and fulfillment requirements',
    );
    expect(cards[4].querySelector('p')?.textContent?.trim()).toBe(
      'Journals, valuation, COGS, and profitability',
    );
  });
});
