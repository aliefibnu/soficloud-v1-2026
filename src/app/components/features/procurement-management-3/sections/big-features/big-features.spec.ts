import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { BigFeatures } from './big-features';

const ID_TRANSLATIONS = {
  PROCUREMENT_MANAGEMENT_3: {
    BIG_FEATURES: {
      TITLE: 'Empat Kendali Utama Untuk Keputusan\nPembelian Yang Lebih Baik',
      SUBTITLE:
        'Setiap area menunjukkan asal kebutuhan, proses yang dikendalikan, dan informasi yang dipakai sebelum perusahaan membuat purchasing commitment.',
      DEMAND_CARD: {
        RIBBON_TITLE: 'DEMAND-DRIVEN PROCUREMENT',
        RIBBON_SUBTITLE: 'PLAN',
        HEADING: 'Procurement dimulai dari kebutuhan\nyang nyata',
        DESCRIPTION:
          'MRP membaca shortage dari Manufacturing Order, sementara minimum stock menjadi dasar replenishment. Keduanya diteruskan ke Purchase Requisition untuk diproses Purchasing.',
        STEPS_ARIA_LABEL: 'Alur kebutuhan pengadaan dari Manufacturing Order hingga RFQ atau PO',
        STEPS: {
          MANUFACTURING_ORDER: {
            TITLE: 'Manufacturing\nOrder',
            SUBTITLE: 'Production demand',
          },
          MRP_REQUIREMENT: {
            TITLE: 'MRP\nRequirement',
            SUBTITLE: 'Material calculation',
          },
          SHORTAGE: {
            TITLE: 'Shortage',
            SUBTITLE: 'Net requirement',
          },
          PURCHASE_REQUISITION: {
            TITLE: 'Purchase\nRequisition',
            SUBTITLE: 'Formal request',
          },
          RFQ_PO: {
            TITLE: 'RFQ / PO',
            SUBTITLE: 'Purchasing action',
          },
        },
      },
      PRICE_CARD: {
        RIBBON_TITLE: 'SUPPLIER PRICE INTELLIGENCE',
        RIBBON_SUBTITLE: 'SOURCE',
        HEADING: 'Bandingkan penawaran sebelum\nmenentukan supplier',
        DESCRIPTION:
          'RFQ dan Supplier Quotation terhubung ke Bid Tabulation. Purchasing dapat melihat harga, MOQ, payment term, dan delivery sekaligus.',
        TABLE_ARIA_LABEL: 'Perbandingan penawaran supplier',
        COLUMNS: {
          SUPPLIER: 'SUPPLIER',
          UNIT_PRICE: 'UNIT PRICE',
          TERM: 'TERM',
          RESULT: 'RESULT',
        },
        ROWS: {
          ROW_1: {
            SUPPLIER: 'PT Alpha Material',
            UNIT_PRICE: 'Rp48.500',
            TERM: '30 Days',
            RESULT: 'Best Price',
          },
          ROW_2: {
            SUPPLIER: 'PT Mitra Industri',
            UNIT_PRICE: 'Rp49.200',
            TERM: '45 Days',
            RESULT: 'Best Term',
          },
          ROW_3: {
            SUPPLIER: 'Global Supply',
            UNIT_PRICE: 'Rp50.100',
            TERM: '30 Days',
            RESULT: 'Review',
          },
        },
      },
      GOVERNANCE_CARD: {
        RIBBON_TITLE: 'GOVERNANCE & ACCOUNTABILITY',
        RIBBON_SUBTITLE: 'CONTROL',
        HEADING: 'Purchasing commitment mengikuti\notorisasi perusahaan',
        DESCRIPTION:
          'Workflow, authorization level, attachment, supplier terms, dan histori approval tersedia dalam transaksi yang sama.',
        BOARD_EYEBROW: 'PURCHASE ORDER - PO - 260909-028',
        BOARD_TITLE: 'Approval sequence',
        STATUS_APPROVED: 'Disetujui',
        STEPS: {
          PURCHASING_MANAGER: 'Purchasing Manager',
          FINANCE_CONTROLLER: 'Finance Controller',
          DIRECTOR: 'Director',
        },
      },
      VISIBILITY_CARD: {
        RIBBON_TITLE: 'PROCURE-TO-PAY VISIBILITY',
        RIBBON_SUBTITLE: 'TRACK',
        HEADING: 'Satu transaksi dapat ditelusuri\nsampai pembayaran',
        DESCRIPTION:
          'Status, outstanding, keterlambatan entry, dan dokumen terkait tersedia dalam satu journey Procure-to-Pay.',
        BOARD_EYEBROW: 'TRANSACTION',
        BOARD_TITLE: 'PR-260908-014',
        STATUS_COMPLETED: 'Completed',
        METRICS_ARIA_LABEL: 'Ringkasan nilai transaksi Procure-to-Pay',
        METRICS: {
          PR_VALUE: { LABEL: 'PR Value', VALUE: 'Rp100 Jt' },
          PO_VALUE: { LABEL: 'PO Value', VALUE: 'Rp96 Jt' },
          RECEIVED: { LABEL: 'Received', VALUE: '100%' },
          PAID: { LABEL: 'Paid', VALUE: 'Rp96 Jt' },
        },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  PROCUREMENT_MANAGEMENT_3: {
    BIG_FEATURES: {
      TITLE: 'Four Key Controls For Better\nPurchasing Decisions',
      SUBTITLE:
        'Each area highlights where demand originates, which processes are governed, and what data informs every purchasing commitment.',
      DEMAND_CARD: {
        RIBBON_TITLE: 'DEMAND-DRIVEN PROCUREMENT',
        RIBBON_SUBTITLE: 'PLAN',
        HEADING: 'Procurement starts from real\noperational demand',
        DESCRIPTION:
          'MRP reads shortages from Manufacturing Orders, while minimum stock triggers replenishment. Both flow into Purchase Requisitions for Purchasing to process.',
        STEPS_ARIA_LABEL: 'Procurement demand flow from Manufacturing Order to RFQ or PO',
        STEPS: {
          MANUFACTURING_ORDER: {
            TITLE: 'Manufacturing\nOrder',
            SUBTITLE: 'Production demand',
          },
          MRP_REQUIREMENT: {
            TITLE: 'MRP\nRequirement',
            SUBTITLE: 'Material calculation',
          },
          SHORTAGE: {
            TITLE: 'Shortage',
            SUBTITLE: 'Net requirement',
          },
          PURCHASE_REQUISITION: {
            TITLE: 'Purchase\nRequisition',
            SUBTITLE: 'Formal request',
          },
          RFQ_PO: {
            TITLE: 'RFQ / PO',
            SUBTITLE: 'Purchasing action',
          },
        },
      },
      PRICE_CARD: {
        RIBBON_TITLE: 'SUPPLIER PRICE INTELLIGENCE',
        RIBBON_SUBTITLE: 'SOURCE',
        HEADING: 'Compare supplier quotes before\nselecting a vendor',
        DESCRIPTION:
          'RFQs and Supplier Quotations feed directly into Bid Tabulation. Purchasing teams review unit price, MOQ, payment terms, and delivery side by side.',
        TABLE_ARIA_LABEL: 'Supplier quote comparison',
        COLUMNS: {
          SUPPLIER: 'SUPPLIER',
          UNIT_PRICE: 'UNIT PRICE',
          TERM: 'TERM',
          RESULT: 'RESULT',
        },
        ROWS: {
          ROW_1: {
            SUPPLIER: 'PT Alpha Material',
            UNIT_PRICE: 'Rp48.500',
            TERM: '30 Days',
            RESULT: 'Best Price',
          },
          ROW_2: {
            SUPPLIER: 'PT Mitra Industri',
            UNIT_PRICE: 'Rp49.200',
            TERM: '45 Days',
            RESULT: 'Best Term',
          },
          ROW_3: {
            SUPPLIER: 'Global Supply',
            UNIT_PRICE: 'Rp50.100',
            TERM: '30 Days',
            RESULT: 'Review',
          },
        },
      },
      GOVERNANCE_CARD: {
        RIBBON_TITLE: 'GOVERNANCE & ACCOUNTABILITY',
        RIBBON_SUBTITLE: 'CONTROL',
        HEADING: 'Purchasing commitments follow\ncompany authorization',
        DESCRIPTION:
          'Workflows, authorization levels, attachments, supplier terms, and approval history stay together within the same transaction.',
        BOARD_EYEBROW: 'PURCHASE ORDER - PO - 260909-028',
        BOARD_TITLE: 'Approval sequence',
        STATUS_APPROVED: 'Approved',
        STEPS: {
          PURCHASING_MANAGER: 'Purchasing Manager',
          FINANCE_CONTROLLER: 'Finance Controller',
          DIRECTOR: 'Director',
        },
      },
      VISIBILITY_CARD: {
        RIBBON_TITLE: 'PROCURE-TO-PAY VISIBILITY',
        RIBBON_SUBTITLE: 'TRACK',
        HEADING: 'Trace every transaction all the\nway to payment',
        DESCRIPTION:
          'Status, outstanding balances, entry delays, and linked documents are all accessible within one Procure-to-Pay journey.',
        BOARD_EYEBROW: 'TRANSACTION',
        BOARD_TITLE: 'PR-260908-014',
        STATUS_COMPLETED: 'Completed',
        METRICS_ARIA_LABEL: 'Procure-to-Pay transaction summary',
        METRICS: {
          PR_VALUE: { LABEL: 'PR Value', VALUE: 'Rp100 Jt' },
          PO_VALUE: { LABEL: 'PO Value', VALUE: 'Rp96 Jt' },
          RECEIVED: { LABEL: 'Received', VALUE: '100%' },
          PAID: { LABEL: 'Paid', VALUE: 'Rp96 Jt' },
        },
      },
    },
  },
};

describe('ProcurementManagement3 BigFeatures', () => {
  let component: BigFeatures;
  let fixture: ComponentFixture<BigFeatures>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BigFeatures],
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

    fixture = TestBed.createComponent(BigFeatures);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the big-features section component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section#big-features with accessible heading, subtitle, and calibrated scroll margins', () => {
    const section = fixture.debugElement.query(By.css('section#big-features'))
      ?.nativeElement as HTMLElement;
    expect(section).toBeTruthy();
    expect(section.getAttribute('tabindex')).toBe('-1');
    expect(section.getAttribute('aria-labelledby')).toBe('big-features-heading');
    expect(section.classList.contains('py-8')).toBe(true);
    expect(section.classList.contains('sm:py-10')).toBe(true);
    expect(section.classList.contains('lg:py-12')).toBe(true);
    expect(section.classList.contains('short:py-8')).toBe(true);
    expect(section.classList.contains('scroll-mt-12')).toBe(true);
    expect(section.classList.contains('sm:scroll-mt-14')).toBe(true);
    expect(section.classList.contains('lg:scroll-mt-12')).toBe(true);
    expect(section.classList.contains('short:scroll-mt-10')).toBe(true);

    const heading = fixture.debugElement.query(By.css('h2#big-features-heading'))
      ?.nativeElement as HTMLHeadingElement;
    expect(heading).toBeTruthy();
    expect(heading.textContent).toContain('Empat Kendali Utama Untuk Keputusan');
    expect(heading.textContent).toContain('Pembelian Yang Lebih Baik');
  });

  it('should render all 4 control cards inside a 2-column responsive grid', () => {
    const cards = fixture.debugElement.queryAll(By.css('section#big-features article'));
    expect(cards.length).toBe(4);
    expect(cards[0].nativeElement.textContent).toContain('DEMAND-DRIVEN PROCUREMENT');
    expect(cards[0].nativeElement.textContent).toContain('PLAN');
    expect(cards[1].nativeElement.textContent).toContain('SUPPLIER PRICE INTELLIGENCE');
    expect(cards[1].nativeElement.textContent).toContain('SOURCE');
    expect(cards[2].nativeElement.textContent).toContain('GOVERNANCE & ACCOUNTABILITY');
    expect(cards[2].nativeElement.textContent).toContain('CONTROL');
    expect(cards[3].nativeElement.textContent).toContain('PROCURE-TO-PAY VISIBILITY');
    expect(cards[3].nativeElement.textContent).toContain('TRACK');
  });

  it('should render the 5 demand-flow steps with exact SVG icons and 4 inter-step connectors', () => {
    const items = fixture.debugElement.queryAll(By.css('.demand-flow-item'));
    expect(items.length).toBe(5);

    const expectedIcons = [
      'manufacturing-order.svg',
      'mrg-replacement.svg',
      'shortage.svg',
      'purchase-requistion.svg',
      'rfg-po.svg',
    ];

    items.forEach((item, index) => {
      const card = item.query(By.css('.demand-step-card'))?.nativeElement as HTMLElement;
      expect(card).toBeTruthy();
      expect(card.classList.contains('rounded-[3px]')).toBe(true);

      const img = item.query(By.css('img'))?.nativeElement as HTMLImageElement;
      expect(img).toBeTruthy();
      expect(img.getAttribute('src')).toContain(`/images/landing/features/2/${expectedIcons[index]}`);
      expect(img.getAttribute('alt')).toBe('');
      expect(img.getAttribute('aria-hidden')).toBe('true');
      expect(img.getAttribute('draggable')).toBe('false');

      const paragraphs = item.queryAll(By.css('p'));
      expect(paragraphs.length).toBe(2);
      expect(paragraphs[1].nativeElement.classList.contains('whitespace-nowrap')).toBe(true);
    });

    const connectors = fixture.debugElement.queryAll(By.css('.demand-flow-connector'));
    expect(connectors.length).toBe(4);
    connectors.forEach((connector) => {
      const el = connector.nativeElement as HTMLElement;
      expect(el.classList.contains('bg-[#2239E7]')).toBe(true);
      expect(el.classList.contains('rounded-full')).toBe(false);
    });
  });

  it('should render the Supplier Price Intelligence table with 4 columns, 3 rows, and teal gradient pills', () => {
    const board = fixture.debugElement.query(By.css('.price-board'))
      ?.nativeElement as HTMLElement;
    expect(board).toBeTruthy();
    expect(board.classList.contains('bg-white')).toBe(true);

    const region = fixture.debugElement.query(By.css('.price-table-wrapper'))
      ?.nativeElement as HTMLElement;
    expect(region).toBeTruthy();
    expect(region.getAttribute('role')).toBe('region');
    expect(region.getAttribute('tabindex')).toBe('0');

    const colHeaders = fixture.debugElement.queryAll(By.css('.price-table thead th[scope="col"]'));
    expect(colHeaders.length).toBe(4);
    expect(colHeaders.map((h) => h.nativeElement.textContent.trim())).toEqual([
      'SUPPLIER',
      'UNIT PRICE',
      'TERM',
      'RESULT',
    ]);

    const rows = fixture.debugElement.queryAll(By.css('.price-table tbody tr'));
    expect(rows.length).toBe(3);

    const rowSummaries = rows.map((row) => ({
      supplier: row.query(By.css('th[scope="row"]')).nativeElement.textContent.trim(),
      badgeText: row.query(By.css('.result-badge')).nativeElement.textContent.trim(),
      badgeBg: row.query(By.css('.result-badge')).nativeElement.style.backgroundImage,
    }));

    expect(rowSummaries[0].supplier).toBe('PT Alpha Material');
    expect(rowSummaries[0].badgeText).toBe('Best Price');
    expect(rowSummaries[1].supplier).toBe('PT Mitra Industri');
    expect(rowSummaries[1].badgeText).toBe('Best Term');
    expect(rowSummaries[2].supplier).toBe('Global Supply');
    expect(rowSummaries[2].badgeText).toBe('Review');

    for (const summary of rowSummaries) {
      expect(summary.badgeBg).toContain('linear-gradient');
      expect(summary.badgeBg).toContain('rgb(13, 149, 150)');
      expect(summary.badgeBg).toContain('rgb(16, 191, 193)');
    }

    const termCells = fixture.debugElement.queryAll(By.css('.price-cell-term'));
    expect(termCells.length).toBe(3);
    for (const cell of termCells) {
      const el = cell.nativeElement as HTMLElement;
      expect(el.classList.contains('text-[#595C78]')).toBe(true);
      expect(el.classList.contains('text-[#8F93A8]')).toBe(false);
    }
  });

  it('should render the Governance & Accountability approval sequence board with 3 vertical steps', () => {
    const board = fixture.debugElement.query(By.css('.governance-board'))
      ?.nativeElement as HTMLElement;
    expect(board).toBeTruthy();
    expect(board.textContent).toContain('PURCHASE ORDER - PO - 260909-028');
    expect(board.textContent).toContain('Approval sequence');

    const stepItems = fixture.debugElement.queryAll(By.css('.approval-seq-item'));
    expect(stepItems.length).toBe(3);

    for (const { index, role } of [
      { index: 0, role: 'Purchasing Manager' },
      { index: 1, role: 'Finance Controller' },
    ]) {
      expect(stepItems[index].nativeElement.textContent).toContain(role);
      const checkImg = stepItems[index].query(By.css('img'))?.nativeElement as HTMLImageElement;
      expect(checkImg?.getAttribute('src')).toContain('/images/landing/features/1/check.svg');
      expect(checkImg?.getAttribute('alt')).toBe('');
      expect(checkImg?.getAttribute('aria-hidden')).toBe('true');
      expect(stepItems[index].query(By.css('.sr-only'))?.nativeElement.textContent?.trim()).toBe(
        'Disetujui',
      );
      expect(stepItems[index].nativeElement.getAttribute('aria-current')).toBeNull();
    }

    expect(stepItems[2].nativeElement.textContent).toContain('Director');
    expect(stepItems[2].nativeElement.textContent).toContain('3');
    expect(stepItems[2].query(By.css('img'))).toBeNull();
    expect(stepItems[2].query(By.css('.sr-only'))).toBeNull();
    expect(stepItems[2].nativeElement.getAttribute('aria-current')).toBe('step');

    const connectors = fixture.debugElement.queryAll(By.css('.approval-seq-connector'));
    expect(connectors.length).toBe(2);
  });

  it('should render the Procure-to-Pay Visibility board with Completed pill and 4 metric rows', () => {
    const board = fixture.debugElement.query(By.css('.visibility-board'))
      ?.nativeElement as HTMLElement;
    expect(board).toBeTruthy();
    expect(board.textContent).toContain('TRANSACTION');
    expect(board.textContent).toContain('PR-260908-014');

    const badge = fixture.debugElement.query(By.css('.visibility-status-badge'))
      ?.nativeElement as HTMLElement;
    expect(badge).toBeTruthy();
    expect(badge.textContent?.trim()).toBe('Completed');
    expect(badge.style.backgroundImage).toContain('linear-gradient');
    expect(badge.style.backgroundImage).toContain('rgb(13, 149, 150)');
    expect(badge.style.backgroundImage).toContain('rgb(16, 191, 193)');

    const rows = fixture.debugElement.queryAll(By.css('.visibility-metric-row'));
    expect(rows.length).toBe(4);
    expect(
      rows.map((row) => [
        row.query(By.css('dt')).nativeElement.textContent.trim(),
        row.query(By.css('dd')).nativeElement.textContent.trim(),
      ]),
    ).toEqual([
      ['PR Value', 'Rp100 Jt'],
      ['PO Value', 'Rp96 Jt'],
      ['Received', '100%'],
      ['Paid', 'Rp96 Jt'],
    ]);
  });

  it('should localize headings when switching language to en', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const heading = fixture.debugElement.query(By.css('h2#big-features-heading'))
      ?.nativeElement as HTMLHeadingElement;
    expect(heading.textContent).toContain('Four Key Controls For Better');
    expect(heading.textContent).toContain('Purchasing Decisions');

    const approvedLabels = fixture.debugElement.queryAll(By.css('.approval-seq-item .sr-only'));
    expect(approvedLabels.length).toBe(2);
    for (const label of approvedLabels) {
      expect(label.nativeElement.textContent?.trim()).toBe('Approved');
    }
  });
});
