import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { FunctionalDepth } from './functional-depth';

describe('FunctionalDepth', () => {
  let component: FunctionalDepth;
  let fixture: ComponentFixture<FunctionalDepth>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FunctionalDepth],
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
        FUNCTIONAL_DEPTH: {
          TITLE_LINE_1: 'Functional Depth For Controlled',
          TITLE_LINE_2: 'And Connected Sales',
          SUBTITLE:
            'Ten capabilities taking sales decisions from cost and pricing through production, logistics, delivery, invoicing, and collection.',
          CARDS: {
            COST_ESTIMATION: {
              TITLE: 'Cost & Sales Estimation',
              DESCRIPTION: 'Build cost estimates and selling prices before issuing customer quotations.',
            },
            BOM_ROUTING: {
              TITLE: 'BOM & Routing Cost Integration',
              DESCRIPTION:
                'Materials, process routing, and production costs form the basis for COGS estimation.',
            },
            QUOTATION_SO: {
              TITLE: 'Quotation & Sales Order Management',
              DESCRIPTION:
                'Manage quotations, conversion to Sales Orders, quantities, pricing, delivery schedules, and order status.',
            },
            FLEXIBLE_PRICING: {
              TITLE: 'Flexible Pricing & Price Category',
              DESCRIPTION:
                'Multi-Level CoA, Journal Entry, Automatic Posting, General Ledger, Trial Balance, Subsidiary Ledger, Period Control, and Closing.',
            },
            CREDIT_LIMIT: {
              TITLE: 'Credit Limit & Customer Control',
              DESCRIPTION: 'Helps control customer credit exposure before an order proceeds further.',
            },
            FG_RESERVATION: {
              TITLE: 'FG Reservation & Availability',
              DESCRIPTION:
                'Check Finished Goods availability and reserve stock for specific Sales Orders.',
            },
            SO_PRODUCTION: {
              TITLE: 'SO to Production Planning',
              DESCRIPTION: 'Shortages flow into SO Unplanned and continue directly to Production Planning.',
            },
            LOGISTICS_PACKING: {
              TITLE: 'Logistics, Container & Packing List',
              DESCRIPTION:
                'Manage shipment preparation, containers, and packing lists ahead of Delivery Orders.',
            },
            DELIVERY_INVOICE: {
              TITLE: 'Delivery, Invoice, Prepaid & Sales Return',
              DESCRIPTION:
                'Complete fulfillment and billing connected in a single integrated transaction chain.',
            },
            ORDER_TO_CASH: {
              TITLE: 'Order-to-Cash Pipeline',
              DESCRIPTION:
                'Monitor orders from quotation through payment, fulfillment, invoicing, and receivables.',
            },
          },
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(FunctionalDepth);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the accessible section heading and 10 capability cards', () => {
    const section = fixture.debugElement.query(By.css('#functional-depth'));
    const heading = fixture.debugElement.query(By.css('#functional-depth-heading'));
    const cards = fixture.debugElement.queryAll(By.css('.functional-depth-card'));

    expect(section).toBeTruthy();
    expect(heading.nativeElement.textContent).toContain('Functional Depth For Controlled');
    expect(cards.length).toBe(10);
    expect(cards[0].nativeElement.textContent).toContain('Cost & Sales Estimation');
    expect(cards[8].nativeElement.textContent).toContain('Delivery, Invoice, Prepaid & Sales Return');
    expect(cards[9].nativeElement.textContent).toContain('Order-to-Cash Pipeline');
  });

  it('should render all 10 decorative illustrations with aria-hidden and valid public paths', () => {
    const images = fixture.debugElement.queryAll(By.css('.functional-depth-illustration'));

    expect(images.length).toBe(10);
    for (const imgDe of images) {
      const img = imgDe.nativeElement as HTMLImageElement;
      expect(img.getAttribute('aria-hidden')).toBe('true');
      expect(img.getAttribute('src')).toContain('/images/landing/features/2/functional-depth/');
    }
  });
});
