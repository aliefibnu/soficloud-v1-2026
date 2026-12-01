import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ThreeMainStrengths } from './three-main-strengths';

describe('ThreeMainStrengths', () => {
  let component: ThreeMainStrengths;
  let fixture: ComponentFixture<ThreeMainStrengths>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThreeMainStrengths],
      providers: [
        provideTranslateService({
          fallbackLang: 'en',
          lang: 'en',
        }),
      ],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('en', {
      SALES_MANAGEMENT_2: {
        THREE_MAIN_STRENGTHS: {
          TITLE: 'Three Core Strengths Connecting Commercial Decisions With Execution',
          SUBTITLE:
            'Sales goes beyond order entry. Every decision moves forward backed by cost clarity, fulfillment readiness, and visibility through payment.',
          COSTING: {
            RIBBON_TITLE: 'SMART SALES COSTING & ESTIMATION',
            RIBBON_TAG: 'ESTIMATE',
            HEADING: 'Build selling prices with clearer cost and margin foundations',
            DESCRIPTION:
              'Estimates connect directly with BOM and Routing so materials, production processes, and estimated COGS form the pricing basis before a quotation is issued.',
            STEPS: {
              INQUIRY: { TITLE: 'Inquiry', SUBTITLE: 'Requirement' },
              BOM_ROUTING: { TITLE: 'BOM & Routing', SUBTITLE: 'Cost driver' },
              ESTIMATED_COGS: { TITLE: 'Estimated COGS', SUBTITLE: 'Cost basis' },
              SELLING_PRICE: { TITLE: 'Selling Price', SUBTITLE: 'Margin review' },
              QUOTATION: { TITLE: 'Quotation', SUBTITLE: 'Customer offer' },
            },
          },
          FULFILLMENT: {
            RIBBON_TITLE: 'SALES-DRIVEN INVENTORY & PRODUCTION',
            RIBBON_TAG: 'FULFILL',
            HEADING: 'Customer demand becomes actionable input for inventory and production',
            DESCRIPTION:
              'Available Finished Goods can be reserved right away. Shortages flow into SO Unplanned and continue to Production Planning and Manufacturing.',
            STAGES: {
              SALES_ORDER: { TITLE: 'Sales Order', SUBTITLE: 'Customer demand' },
              FG_AVAILABLE: { TITLE: 'FG Availability', SUBTITLE: 'Stock check' },
              RESERVE_FG: { TITLE: 'Reserve FG', SUBTITLE: 'Available' },
              SO_UNPLANNED: { TITLE: 'SO Unplanned', SUBTITLE: 'Shortage' },
              PRODUCTION: { TITLE: 'Production', SUBTITLE: 'Fulfill' },
            },
          },
          VISIBILITY: {
            RIBBON_TITLE: 'COMPLETE ORDER-TO-CASH VISIBILITY',
            RIBBON_TAG: 'TRACE',
            HEADING: 'Track commercial, fulfillment, delivery, billing, and collection status.',
            DESCRIPTION:
              'Quotations, Sales Orders, logistics, packing, Delivery Orders, invoices, Accounts Receivable, and payments stay connected in one transaction chain.',
            BOARD_EYEBROW: 'ORDER-TO-CASH STATUS',
            BOARD_ORDER_CODE: 'SO-2609-0182',
            BOARD_BADGE: '67% complete',
            ROWS: {
              ORDER: { LABEL: 'Order', VALUE: 'Confirmed' },
              FULFILLMENT: { LABEL: 'Fulfillment', VALUE: 'In Production' },
              FINANCIAL: { LABEL: 'Financial', VALUE: 'Not Invoiced' },
            },
          },
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(ThreeMainStrengths);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the accessible section heading and 3 strength cards', () => {
    const section = fixture.debugElement.query(By.css('#three-main-strengths'));
    const heading = fixture.debugElement.query(By.css('#three-main-strengths-heading'));
    const cards = fixture.debugElement.queryAll(By.css('article'));

    expect(section).toBeTruthy();
    expect(heading.nativeElement.textContent).toContain('Three Core Strengths');
    expect(cards.length).toBe(3);
  });

  it('should render all 5 costing flow steps and 4 arrow connectors in Card 1', () => {
    const stepCards = fixture.debugElement.queryAll(By.css('.flow-step-card'));
    const connectors = fixture.debugElement.queryAll(By.css('.flow-connector-svg'));

    expect(stepCards.length).toBe(5);
    expect(connectors.length).toBe(4);
    expect(stepCards[0].nativeElement.textContent).toContain('Inquiry');
    expect(stepCards[4].nativeElement.textContent).toContain('Quotation');
  });

  it('should render all 5 fulfillment pipeline stages in Card 2', () => {
    const stageCards = fixture.debugElement.queryAll(By.css('.fulfillment-stage-card'));

    expect(stageCards.length).toBe(5);
    expect(stageCards[0].nativeElement.textContent).toContain('Sales Order');
    expect(stageCards[1].nativeElement.textContent).toContain('FG Availability');
    expect(stageCards[4].nativeElement.textContent).toContain('Production');
  });

  it('should render Order-to-Cash board, 67% progressbar, and 3 status rows in Card 3', () => {
    const nativeEl = fixture.nativeElement as HTMLElement;
    const progressbar = fixture.debugElement.query(By.css('[role="progressbar"]'));
    const statusTerms = fixture.debugElement.queryAll(By.css('dl dt'));

    expect(nativeEl.textContent).toContain('SO-2609-0182');
    expect(nativeEl.textContent).toContain('67% complete');
    expect(progressbar.nativeElement.getAttribute('aria-valuenow')).toBe('67');
    expect(statusTerms.length).toBe(3);
  });
});
