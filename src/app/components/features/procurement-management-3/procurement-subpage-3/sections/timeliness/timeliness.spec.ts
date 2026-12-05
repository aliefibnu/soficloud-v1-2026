import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { Timeliness } from './timeliness';

const ID_TRANSLATIONS = {
  PROCUREMENT_MANAGEMENT_3: {
    TIMELINESS: {
      TITLE: 'Ketahui Kapan Transaksi Terjadi Dan Kapan\nData Benar-benar Dicatat',
      SUBTITLE:
        'Document Date menunjukkan tanggal bisnis. Create Date menunjukkan waktu transaksi dibuat di SOFICloud. Selisihnya membantu management melihat keterlambatan administrasi yang memengaruhi stock, costing, dan accounting cut-off.',
      TABLE_ARIA_LABEL: 'Perbandingan Document Date, Create Date, dan Entry Gap',
      CARDS_ARIA_LABEL: 'Tiga manfaat utama pemantauan ketepatan waktu',
      COLUMNS: {
        DOCUMENT: 'DOCUMENT',
        DOCUMENT_DATE: 'DOCUMENT DATE',
        CREATE_DATE: 'CREATE DATE',
        ENTRY_GAP: 'ENTRY GAP',
      },
      ROWS: {
        PO: {
          DOCUMENT: 'PO',
          DOCUMENT_DATE: '08 Sep 2026',
          CREATE_DATE: '08 Sep 2026',
          ENTRY_GAP: '0 Day',
        },
        GRN: {
          DOCUMENT: 'GRN',
          DOCUMENT_DATE: '10 Sep 2026',
          CREATE_DATE: '15 Sep 2026',
          ENTRY_GAP: '+5 Days Late',
        },
        SUPPLIER_INVOICE: {
          DOCUMENT: 'Supplier Invoice',
          DOCUMENT_DATE: '12 Sep 2026',
          CREATE_DATE: '16 Sep 2026',
          ENTRY_GAP: '+4 Days Late',
        },
      },
      CARDS: {
        CARD_1: {
          DESCRIPTION: 'Mendeteksi late entry penerimaan barang dan dokumen supplier.',
        },
        CARD_2: {
          DESCRIPTION: 'Membedakan keterlambatan operasional dari keterlambatan administrasi.',
        },
        CARD_3: {
          DESCRIPTION: 'Memberi data objektif untuk evaluasi disiplin proses dan workload tim.',
        },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  PROCUREMENT_MANAGEMENT_3: {
    TIMELINESS: {
      TITLE: 'Know When a Transaction Happened and When\nData Was Actually Recorded',
      SUBTITLE:
        'Document Date shows the business date. Create Date shows when the transaction was created in SOFICloud. The gap helps management spot administrative delays affecting stock, costing, and accounting cut-off.',
      TABLE_ARIA_LABEL: 'Comparison of Document Date, Create Date, and Entry Gap',
      CARDS_ARIA_LABEL: 'Three key benefits of timeliness monitoring',
      COLUMNS: {
        DOCUMENT: 'DOCUMENT',
        DOCUMENT_DATE: 'DOCUMENT DATE',
        CREATE_DATE: 'CREATE DATE',
        ENTRY_GAP: 'ENTRY GAP',
      },
      ROWS: {
        PO: {
          DOCUMENT: 'PO',
          DOCUMENT_DATE: '08 Sep 2026',
          CREATE_DATE: '08 Sep 2026',
          ENTRY_GAP: '0 Day',
        },
        GRN: {
          DOCUMENT: 'GRN',
          DOCUMENT_DATE: '10 Sep 2026',
          CREATE_DATE: '15 Sep 2026',
          ENTRY_GAP: '+5 Days Late',
        },
        SUPPLIER_INVOICE: {
          DOCUMENT: 'Supplier Invoice',
          DOCUMENT_DATE: '12 Sep 2026',
          CREATE_DATE: '16 Sep 2026',
          ENTRY_GAP: '+4 Days Late',
        },
      },
      CARDS: {
        CARD_1: {
          DESCRIPTION: 'Detects late entries in goods receipts and supplier documents.',
        },
        CARD_2: {
          DESCRIPTION: 'Distinguishes operational delays from administrative delays.',
        },
        CARD_3: {
          DESCRIPTION: 'Provides objective data to evaluate process discipline and team workload.',
        },
      },
    },
  },
};

describe('ProcurementManagement3 Timeliness', () => {
  let component: Timeliness;
  let fixture: ComponentFixture<Timeliness>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Timeliness],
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

    fixture = TestBed.createComponent(Timeliness);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the timeliness section component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section#timeliness with centered heading, tabindex="-1", and calibrated scroll margins', () => {
    const section = fixture.debugElement.query(By.css('section#timeliness'))
      ?.nativeElement as HTMLElement;
    expect(section).toBeTruthy();
    expect(section.getAttribute('tabindex')).toBe('-1');
    expect(section.getAttribute('aria-labelledby')).toBe('timeliness-heading');
    expect(section.classList.contains('scroll-mt-12')).toBe(true);
    expect(section.classList.contains('sm:scroll-mt-14')).toBe(true);
    expect(section.classList.contains('lg:scroll-mt-12')).toBe(true);
    expect(section.classList.contains('short:scroll-mt-10')).toBe(true);

    const h2 = fixture.debugElement.query(By.css('h2#timeliness-heading'))
      ?.nativeElement as HTMLHeadingElement;
    expect(h2).toBeTruthy();
    expect(h2.className).not.toContain('short:text-');
    expect(h2.textContent).toContain('Ketahui Kapan Transaksi Terjadi Dan Kapan');
    expect(h2.textContent).toContain('Data Benar-benar Dicatat');
  });

  it('should render a semantic 4-column comparison table inside a focusable region with all 3 document rows and status pills', () => {
    const region = fixture.debugElement.query(By.css('.timeliness-table-region'))
      ?.nativeElement as HTMLElement;
    expect(region.getAttribute('role')).toBe('region');
    expect(region.getAttribute('tabindex')).toBe('0');
    expect(region.getAttribute('aria-label')).toBe(
      'Perbandingan Document Date, Create Date, dan Entry Gap',
    );

    const headers = fixture.debugElement
      .queryAll(By.css('table thead th[scope="col"]'))
      .map((el) => (el.nativeElement as HTMLElement).textContent?.trim());
    expect(headers).toEqual(['DOCUMENT', 'DOCUMENT DATE', 'CREATE DATE', 'ENTRY GAP']);

    const rows = fixture.debugElement.queryAll(By.css('table tbody tr.timeliness-row'));
    expect(rows.length).toBe(3);

    const expectedRows = [
      {
        id: 'po',
        document: 'PO',
        documentDate: '08 Sep 2026',
        createDate: '08 Sep 2026',
        entryGap: '0 Day',
        status: 'on-time',
      },
      {
        id: 'grn',
        document: 'GRN',
        documentDate: '10 Sep 2026',
        createDate: '15 Sep 2026',
        entryGap: '+5 Days Late',
        status: 'late',
      },
      {
        id: 'supplier-invoice',
        document: 'Supplier Invoice',
        documentDate: '12 Sep 2026',
        createDate: '16 Sep 2026',
        entryGap: '+4 Days Late',
        status: 'late',
      },
    ];

    rows.forEach((rowDebug, index) => {
      const expected = expectedRows[index];
      const rowEl = rowDebug.nativeElement as HTMLTableRowElement;
      expect(rowEl.getAttribute('data-document-id')).toBe(expected.id);

      const docCell = rowDebug.query(By.css('th[scope="row"]')).nativeElement as HTMLElement;
      const cells = rowDebug.queryAll(By.css('td')).map((c) => c.nativeElement as HTMLElement);
      const pill = rowDebug.query(By.css('.timeliness-gap-pill')).nativeElement as HTMLElement;

      expect(docCell.textContent?.trim()).toBe(expected.document);
      expect(cells[0].textContent?.trim()).toBe(expected.documentDate);
      expect(cells[1].textContent?.trim()).toBe(expected.createDate);
      expect(pill.textContent?.trim()).toBe(expected.entryGap);
      expect(pill.getAttribute('data-status')).toBe(expected.status);

      if (expected.status === 'on-time') {
        expect(pill.classList.contains('text-white')).toBe(true);
        expect(pill.style.backgroundImage).toContain('linear-gradient');
      } else {
        expect(pill.classList.contains('bg-[#FFEEEC]')).toBe(true);
        expect(pill.classList.contains('text-[#23244E]')).toBe(true);
      }
    });
  });

  it('should render 3 heading-free right-hand descriptions (01–03) with corner badges', () => {
    const cards = fixture.debugElement.queryAll(By.css('.timeliness-card'));
    expect(cards.length).toBe(3);

    const expectedDescriptions = [
      'Mendeteksi late entry penerimaan barang dan dokumen supplier.',
      'Membedakan keterlambatan operasional dari keterlambatan administrasi.',
      'Memberi data objektif untuk evaluasi disiplin proses dan workload tim.',
    ];

    cards.forEach((card, index) => {
      expect(card.query(By.css('h3'))).toBeNull();
      expect(card.query(By.css('p')).nativeElement.textContent.trim()).toBe(
        expectedDescriptions[index],
      );
      expect(card.query(By.css('.timeliness-card-badge')).nativeElement.textContent.trim()).toBe(
        `0${index + 1}`,
      );
    });
  });

  it('should widen header/subtitle to 2 lines and apply short-viewport vertical compaction without shrinking heading typography', () => {
    const section = fixture.debugElement.query(By.css('section#timeliness'))
      ?.nativeElement as HTMLElement;
    const header = fixture.debugElement.query(By.css('.timeliness-header'))
      ?.nativeElement as HTMLElement;
    const h2 = fixture.debugElement.query(By.css('h2#timeliness-heading'))
      ?.nativeElement as HTMLElement;
    const subtitle = fixture.debugElement.query(By.css('.timeliness-subtitle'))
      ?.nativeElement as HTMLElement;
    const grid = fixture.debugElement.query(By.css('.timeliness-grid'))
      ?.nativeElement as HTMLElement;
    const headerCell = fixture.debugElement.query(By.css('table thead th[scope="col"]'))
      ?.nativeElement as HTMLElement;
    const bodyCell = fixture.debugElement.query(By.css('table tbody th[scope="row"]'))
      ?.nativeElement as HTMLElement;
    const cardsList = fixture.debugElement.query(By.css('.timeliness-cards-list'))
      ?.nativeElement as HTMLElement;
    const card = fixture.debugElement.query(By.css('.timeliness-card'))
      ?.nativeElement as HTMLElement;
    const cardBadge = fixture.debugElement.query(By.css('.timeliness-card-badge'))
      ?.nativeElement as HTMLElement;

    expect(section.classList.contains('py-8')).toBe(true);
    expect(section.classList.contains('sm:py-10')).toBe(true);
    expect(section.classList.contains('lg:py-12')).toBe(true);
    expect(section.classList.contains('short:py-8')).toBe(true);
    expect(section.classList.contains('short:scroll-mt-10')).toBe(true);
    expect(header.classList.contains('max-w-full')).toBe(true);
    expect(h2.className).not.toContain('short:text-');
    expect(subtitle.classList.contains('max-w-230')).toBe(true);
    expect(subtitle.classList.contains('short:mt-2')).toBe(true);
    expect(grid.classList.contains('short:mt-5')).toBe(true);
    expect(headerCell.classList.contains('short:py-3.5')).toBe(false);
    expect(bodyCell.classList.contains('short:py-4')).toBe(false);
    expect(grid.classList.contains('lg:max-w-[1124px]')).toBe(true);
    expect(grid.classList.contains('lg:items-center')).toBe(true);
    expect(cardsList.classList.contains('h-full')).toBe(false);
    expect(card.classList.contains('lg:min-h-19')).toBe(true);
    expect(card.classList.contains('lg:py-2')).toBe(true);
    expect(card.classList.contains('lg:justify-center')).toBe(true);
    expect(cardBadge.classList.contains('w-6.5')).toBe(true);

    const cardDescription = fixture.debugElement.query(By.css('.timeliness-card p'))
      ?.nativeElement as HTMLElement;
    expect(cardDescription.classList.contains('text-left')).toBe(true);
  });

  it('should localize heading, subtitle, and card copy when switching language to en', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const h2 = fixture.debugElement.query(By.css('h2#timeliness-heading'))
      .nativeElement as HTMLElement;
    expect(h2.textContent).toContain('Know When a Transaction Happened and When');
    expect(h2.textContent).toContain('Data Was Actually Recorded');

    const card1Desc = fixture.debugElement
      .query(By.css('[data-card-id="late-entry-detection"] p'))
      .nativeElement.textContent.trim();
    expect(card1Desc).toBe('Detects late entries in goods receipts and supplier documents.');

    const card2Desc = fixture.debugElement
      .query(By.css('[data-card-id="operational-delay"] p'))
      .nativeElement.textContent.trim();
    expect(card2Desc).toBe('Distinguishes operational delays from administrative delays.');

    const card3Desc = fixture.debugElement
      .query(By.css('[data-card-id="process-discipline"] p'))
      .nativeElement.textContent.trim();
    expect(card3Desc).toBe(
      'Provides objective data to evaluate process discipline and team workload.',
    );
  });
});
