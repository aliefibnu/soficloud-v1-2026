import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { P2pTracking } from './p2p-tracking';

const ID_TRANSLATIONS = {
  PROCUREMENT_MANAGEMENT_3: {
    P2P_TRACKING: {
      TITLE: 'Satu order menjadi pusat keterhubungan\ndari inquiry hingga payment',
      SUBTITLE:
        'Demand, reservation, production requirement, shipment, delivery, invoice, dan payment dapat ditelusuri dari rangkaian proses yang sama.',
      JOURNEY_EYEBROW: 'PROCUREMENT JOURNEY',
      JOURNEY_CODE: 'PR-260908-014',
      STEPS_ARIA_LABEL: 'Tahapan alur Procure-to-Pay dari Purchase Requisition hingga Payment',
      SUMMARY_ARIA_LABEL: 'Ringkasan status transaksi PR-260908-014',
      STEPS: {
        PURCHASE_REQUISITION: {
          TITLE: 'Purchase Requisition',
          CODE: 'PR-260908',
          METRIC: 'Rp100.000.000',
        },
        REQUEST_QUOTATION: {
          TITLE: 'Request Quotation',
          CODE: 'RFQ-260908-009',
          METRIC: '3 Suppliers',
        },
        BID_TABULATION: {
          TITLE: 'Bid Tabulation',
          CODE: 'BT-260908-003',
          METRIC: 'Selected',
        },
        PURCHASE_ORDER: {
          TITLE: 'Purchase Order',
          CODE: 'PO-260908-028',
          METRIC: 'Rp96.000.000',
        },
        GOODS_RECEIPT: {
          TITLE: 'Goods Receipt',
          CODE: 'GRN-260910',
          METRIC: '100%',
        },
        SUPPLIER_INVOICE: {
          TITLE: 'Supplier Invoice',
          CODE: 'SI-290912-019',
          METRIC: 'Rp96.000.000',
        },
        PAYMENT: {
          TITLE: 'Payment',
          CODE: 'PAY-260930-007',
          METRIC: 'Paid',
        },
      },
      SUMMARY: {
        PR_DOC: {
          LABEL: 'PR-260908',
          VALUE: 'Purchase Requisition',
        },
        PO_VALUE: {
          LABEL: 'PO VALUE',
          VALUE: 'Rp96 Jt',
        },
        RECEIVED: {
          LABEL: 'RECEIVED',
          VALUE: '100%',
        },
        PAID: {
          LABEL: 'PAID',
          VALUE: 'Rp96 Jt',
        },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  PROCUREMENT_MANAGEMENT_3: {
    P2P_TRACKING: {
      TITLE: 'One order becomes the central link\nfrom inquiry to payment',
      SUBTITLE:
        'Demand, reservations, production requirements, shipments, deliveries, invoices, and payments stay traceable across the same workflow.',
      JOURNEY_EYEBROW: 'PROCUREMENT JOURNEY',
      JOURNEY_CODE: 'PR-260908-014',
      STEPS_ARIA_LABEL: 'Procure-to-Pay workflow steps from Purchase Requisition to Payment',
      SUMMARY_ARIA_LABEL: 'Transaction summary for PR-260908-014',
      STEPS: {
        PURCHASE_REQUISITION: {
          TITLE: 'Purchase Requisition',
          CODE: 'PR-260908',
          METRIC: 'Rp100.000.000',
        },
        REQUEST_QUOTATION: {
          TITLE: 'Request Quotation',
          CODE: 'RFQ-260908-009',
          METRIC: '3 Suppliers',
        },
        BID_TABULATION: {
          TITLE: 'Bid Tabulation',
          CODE: 'BT-260908-003',
          METRIC: 'Selected',
        },
        PURCHASE_ORDER: {
          TITLE: 'Purchase Order',
          CODE: 'PO-260908-028',
          METRIC: 'Rp96.000.000',
        },
        GOODS_RECEIPT: {
          TITLE: 'Goods Receipt',
          CODE: 'GRN-260910',
          METRIC: '100%',
        },
        SUPPLIER_INVOICE: {
          TITLE: 'Supplier Invoice',
          CODE: 'SI-290912-019',
          METRIC: 'Rp96.000.000',
        },
        PAYMENT: {
          TITLE: 'Payment',
          CODE: 'PAY-260930-007',
          METRIC: 'Paid',
        },
      },
      SUMMARY: {
        PR_DOC: {
          LABEL: 'PR-260908',
          VALUE: 'Purchase Requisition',
        },
        PO_VALUE: {
          LABEL: 'PO VALUE',
          VALUE: 'Rp96 Jt',
        },
        RECEIVED: {
          LABEL: 'RECEIVED',
          VALUE: '100%',
        },
        PAID: {
          LABEL: 'PAID',
          VALUE: 'Rp96 Jt',
        },
      },
    },
  },
};

describe('ProcurementManagement3 P2pTracking', () => {
  let component: P2pTracking;
  let fixture: ComponentFixture<P2pTracking>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [P2pTracking],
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

    fixture = TestBed.createComponent(P2pTracking);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the p2p-tracking section component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section#p2p-tracking with left-aligned heading, tabindex="-1", and calibrated scroll margins', () => {
    const section = fixture.debugElement.query(By.css('section#p2p-tracking'))
      ?.nativeElement as HTMLElement;
    expect(section).toBeTruthy();
    expect(section.getAttribute('tabindex')).toBe('-1');
    expect(section.getAttribute('aria-labelledby')).toBe('p2p-tracking-heading');
    expect(section.classList.contains('scroll-mt-12')).toBe(true);
    expect(section.classList.contains('sm:scroll-mt-14')).toBe(true);
    expect(section.classList.contains('lg:scroll-mt-12')).toBe(true);

    const h2 = fixture.debugElement.query(By.css('h2#p2p-tracking-heading'))
      ?.nativeElement as HTMLHeadingElement;
    expect(h2).toBeTruthy();
    expect(h2.textContent).toContain('Satu order menjadi pusat keterhubungan');
    expect(h2.textContent).toContain('dari inquiry hingga payment');

    const journeyCode = fixture.debugElement.query(By.css('h3#p2p-journey-code'))
      ?.nativeElement as HTMLHeadingElement;
    expect(journeyCode.textContent?.trim()).toBe('PR-260908-014');
  });

  it('should render all 7 numbered journey steps (01–07) with 6 rectangular blue connectors', () => {
    const stepItems = fixture.debugElement.queryAll(By.css('.p2p-step-item'));
    expect(stepItems.length).toBe(7);

    const expectedSteps = [
      { number: '01', title: 'Purchase Requisition', code: 'PR-260908', metric: 'Rp100.000.000' },
      { number: '02', title: 'Request Quotation', code: 'RFQ-260908-009', metric: '3 Suppliers' },
      { number: '03', title: 'Bid Tabulation', code: 'BT-260908-003', metric: 'Selected' },
      { number: '04', title: 'Purchase Order', code: 'PO-260908-028', metric: 'Rp96.000.000' },
      { number: '05', title: 'Goods Receipt', code: 'GRN-260910', metric: '100%' },
      { number: '06', title: 'Supplier Invoice', code: 'SI-290912-019', metric: 'Rp96.000.000' },
      { number: '07', title: 'Payment', code: 'PAY-260930-007', metric: 'Paid' },
    ];

    stepItems.forEach((item, index) => {
      const badge = item.query(By.css('.p2p-step-badge')).nativeElement as HTMLElement;
      const title = item.query(By.css('h4')).nativeElement as HTMLElement;
      const paragraphs = item.queryAll(By.css('p'));

      expect(badge.textContent?.trim()).toBe(expectedSteps[index].number);
      expect(title.textContent?.trim()).toBe(expectedSteps[index].title);
      expect(paragraphs[0].nativeElement.textContent?.trim()).toBe(expectedSteps[index].code);
      expect(paragraphs[1].nativeElement.textContent?.trim()).toBe(expectedSteps[index].metric);
    });

    const connectors = fixture.debugElement.queryAll(By.css('.p2p-step-connector'));
    expect(connectors.length).toBe(6);
    connectors.forEach((connector) => {
      expect(connector.nativeElement.classList.contains('bg-[#2340D9]')).toBe(true);
    });
  });

  it('should render all 4 blue-outlined summary cards in a semantic description list', () => {
    const summaryCards = fixture.debugElement.queryAll(By.css('.p2p-summary-card'));
    expect(summaryCards.length).toBe(4);

    const expectedSummary = [
      ['PR-260908', 'Purchase Requisition'],
      ['PO VALUE', 'Rp96 Jt'],
      ['RECEIVED', '100%'],
      ['PAID', 'Rp96 Jt'],
    ];

    summaryCards.forEach((card, index) => {
      const el = card.nativeElement as HTMLElement;
      expect(el.classList.contains('border-2')).toBe(true);
      expect(el.classList.contains('border-[#1C73E8]')).toBe(true);
      expect(el.classList.contains('shadow-[0_3px_12px_rgba(28,115,232,0.12)]')).toBe(true);
      expect(card.query(By.css('dt')).nativeElement.textContent.trim()).toBe(
        expectedSummary[index][0],
      );
      expect(card.query(By.css('dd')).nativeElement.textContent.trim()).toBe(
        expectedSummary[index][1],
      );
    });
  });

  it('should apply short-viewport vertical compaction classes without shrinking heading typography', () => {
    const section = fixture.debugElement.query(By.css('section#p2p-tracking'))
      ?.nativeElement as HTMLElement;
    const h2 = fixture.debugElement.query(By.css('h2#p2p-tracking-heading'))
      ?.nativeElement as HTMLElement;
    const stageCard = fixture.debugElement.query(By.css('.p2p-stage-card'))
      ?.nativeElement as HTMLElement;
    const stepsContainer = fixture.debugElement.query(By.css('.p2p-steps-container'))
      ?.nativeElement as HTMLElement;
    const stepCard = fixture.debugElement.query(By.css('.p2p-step-card'))
      ?.nativeElement as HTMLElement;
    const summaryGrid = fixture.debugElement.query(By.css('.p2p-summary-grid'))
      ?.nativeElement as HTMLElement;
    const summaryCard = fixture.debugElement.query(By.css('.p2p-summary-card'))
      ?.nativeElement as HTMLElement;

    expect(section.classList.contains('py-8')).toBe(true);
    expect(section.classList.contains('sm:py-10')).toBe(true);
    expect(section.classList.contains('lg:py-12')).toBe(true);
    expect(section.classList.contains('short:py-8')).toBe(true);
    expect(section.classList.contains('short:scroll-mt-10')).toBe(true);
    expect(h2.className).not.toContain('short:text-');
    expect(stageCard.classList.contains('short:mt-5')).toBe(true);
    expect(stageCard.classList.contains('short:py-6')).toBe(true);
    expect(stepsContainer.classList.contains('short:mt-5')).toBe(true);
    expect(stepCard.classList.contains('short:py-3')).toBe(true);
    expect(summaryGrid.classList.contains('short:mt-4')).toBe(true);
    expect(summaryCard.classList.contains('short:py-3')).toBe(true);
  });

  it('should localize heading and subtitle when switching language to en', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const h2 = fixture.debugElement.query(By.css('h2#p2p-tracking-heading')).nativeElement;
    expect(h2.textContent).toContain('One order becomes the central link');
    expect(h2.textContent).toContain('from inquiry to payment');
  });
});
