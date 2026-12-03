import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { OneOrder } from './one-order';

describe('OneOrder', () => {
  let component: OneOrder;
  let fixture: ComponentFixture<OneOrder>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneOrder],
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
        ONE_ORDER: {
          TITLE_LINE_1: 'One order becomes the central hub',
          TITLE_LINE_2: 'connecting inquiry through payment',
          SUBTITLE:
            'Demand, reservation, production requirements, shipment, delivery, invoicing, and payment can all be traced from the exact same process chain.',
          CARD_TITLE: 'CUSTOMER DEMAND TO REVENUE',
          CARD_SUBTITLE: 'ORDER-TO-CASH PIPELINE',
          PREV_ARIA: 'Previous pipeline stage',
          NEXT_ARIA: 'Next pipeline stage',
          STAGES: {
            STAGE_01: { NUMBER: '01', TITLE: 'Customer Inquiry', SUBTITLE: 'RFQ' },
            STAGE_02: { NUMBER: '02', TITLE: 'Cost Estimate', SUBTITLE: 'COGS' },
            STAGE_03: { NUMBER: '03', TITLE: 'Quotation', SUBTITLE: 'Offer' },
            STAGE_04: { NUMBER: '04', TITLE: 'Sales Order', SUBTITLE: 'Demand' },
            STAGE_05: { NUMBER: '05', TITLE: 'Credit & Pricing', SUBTITLE: 'Control' },
            STAGE_06: { NUMBER: '06', TITLE: 'FG Reservation', SUBTITLE: 'Fulfill' },
            STAGE_07: { NUMBER: '07', TITLE: 'Production', SUBTITLE: 'Shortage' },
            STAGE_08: { NUMBER: '08', TITLE: 'Logistics', SUBTITLE: 'Container' },
            STAGE_09: { NUMBER: '09', TITLE: 'Packing List', SUBTITLE: 'Shipment' },
            STAGE_10: { NUMBER: '10', TITLE: 'Delivery Order', SUBTITLE: 'Delivery' },
            STAGE_11: { NUMBER: '11', TITLE: 'Sales Invoice', SUBTITLE: 'Billing' },
            STAGE_12: { NUMBER: '12', TITLE: 'Receivable', SUBTITLE: 'AR' },
            STAGE_13: { NUMBER: '13', TITLE: 'Payment', SUBTITLE: 'Collected' },
          },
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(OneOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the centered #FDFDFD section heading, subtitle, pipeline header, and all 13 stage cards', () => {
    const header = fixture.debugElement.query(By.css('header')).nativeElement as HTMLElement;
    const heading = fixture.debugElement.query(By.css('#one-order-heading'))
      .nativeElement as HTMLElement;
    const subtitle = fixture.debugElement.query(By.css('header p')).nativeElement as HTMLElement;
    const cards = fixture.debugElement.queryAll(By.css('.pipeline-stage-card'));

    expect(header.classList.contains('text-center')).toBe(true);
    expect(heading.classList.contains('text-[#FDFDFD]')).toBe(true);
    expect(subtitle.classList.contains('text-[#FDFDFD]')).toBe(true);
    expect(heading.textContent).toContain('One order becomes the central hub');
    expect(cards.length).toBe(13);
    expect(cards[0].nativeElement.textContent).toContain('01');
    expect(cards[0].nativeElement.textContent).toContain('Customer Inquiry');
    expect(cards[12].nativeElement.textContent).toContain('13');
    expect(cards[12].nativeElement.textContent).toContain('Payment');
  });

  it('should slide 1 card per click and disable prev at start and next at end', () => {
    const prevBtn = fixture.debugElement.query(
      By.css('button[aria-label="Previous pipeline stage"]'),
    ).nativeElement as HTMLButtonElement;
    const nextBtn = fixture.debugElement.query(
      By.css('button[aria-label="Next pipeline stage"]'),
    ).nativeElement as HTMLButtonElement;

    expect(prevBtn.disabled).toBe(true);
    expect(nextBtn.disabled).toBe(false);
    expect(component.stepIndex()).toBe(0);

    nextBtn.click();
    fixture.detectChanges();
    expect(component.stepIndex()).toBe(1);
    expect(prevBtn.disabled).toBe(false);

    while (component.canGoNext()) {
      nextBtn.click();
    }
    fixture.detectChanges();
    expect(component.stepIndex()).toBe(component.maxSteps());
    expect(nextBtn.disabled).toBe(true);

    nextBtn.click();
    fixture.detectChanges();
    expect(component.stepIndex()).toBe(component.maxSteps());

    prevBtn.click();
    fixture.detectChanges();
    expect(component.stepIndex()).toBe(component.maxSteps() - 1);
    expect(nextBtn.disabled).toBe(false);
  });

  it('should support keyboard arrow navigation inside carousel viewport', () => {
    const viewport = fixture.debugElement.query(By.css('[role="region"]'))
      .nativeElement as HTMLElement;

    viewport.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(component.stepIndex()).toBe(1);

    viewport.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    fixture.detectChanges();
    expect(component.stepIndex()).toBe(0);
  });
});
