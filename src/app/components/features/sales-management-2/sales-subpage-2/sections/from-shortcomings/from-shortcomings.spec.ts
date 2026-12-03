import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { FromShortcomings } from './from-shortcomings';

describe('FromShortcomings', () => {
  let component: FromShortcomings;
  let fixture: ComponentFixture<FromShortcomings>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FromShortcomings],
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
        FROM_SHORTCOMINGS: {
          TITLE_LINE_1: 'From Finished Goods Shortages',
          TITLE_LINE_2: 'To Shipment And Billing',
          SUBTITLE:
            'Sales Orders drive planning, manufacturing, logistics, and delivery as one measurable execution layer.',
          CARDS: {
            DEMAND_TO_PLANNING: {
              HEADING: 'Customer demand flows directly into production planning.',
              DESCRIPTION:
                'Available stock is reserved. Any shortage becomes an SO Unplanned order for Planning review before continuing to Manufacturing.',
              STEPS: {
                STEP_01: { NUMBER: '01', LABEL: 'Sales Order' },
                STEP_02: { NUMBER: '02', LABEL: 'FG Reservation' },
                STEP_03: { NUMBER: '03', LABEL: 'SO Unplanned' },
                STEP_04: { NUMBER: '04', LABEL: 'Production Planning' },
                STEP_05: { NUMBER: '05', LABEL: 'Manufacturing' },
              },
            },
            PACKING_TO_DELIVERY: {
              HEADING: 'Packing becomes the operational layer ahead of Delivery Order.',
              DESCRIPTION:
                'Available stock is reserved. Any shortage becomes an SO Unplanned order for Planning review before continuing to Manufacturing.',
              STEPS: {
                STEP_01: { NUMBER: '01', LABEL: 'Logistics' },
                STEP_02: { NUMBER: '02', LABEL: 'Container' },
                STEP_03: { NUMBER: '03', LABEL: 'Packing List' },
                STEP_04: { NUMBER: '04', LABEL: 'Production Planning' },
                STEP_05: { NUMBER: '05', LABEL: 'Manufacturing' },
              },
            },
          },
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(FromShortcomings);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section heading and both execution layer cards', () => {
    const section = fixture.debugElement.query(By.css('#from-shortcomings'));
    const heading = fixture.debugElement.query(By.css('#from-shortcomings-heading'));
    const cards = fixture.debugElement.queryAll(By.css('.execution-card'));

    expect(section).toBeTruthy();
    expect(heading.nativeElement.textContent).toContain('From Finished Goods Shortages');
    expect(cards.length).toBe(2);
    expect(cards[0].nativeElement.textContent).toContain(
      'Customer demand flows directly into production planning.',
    );
    expect(cards[1].nativeElement.textContent).toContain(
      'Packing becomes the operational layer ahead of Delivery Order.',
    );
  });

  it('should render 5 steps per card and mark active steps with aria-current="step"', () => {
    const badges = fixture.debugElement.queryAll(By.css('.execution-step-badge'));
    const activeBadges = fixture.debugElement.queryAll(By.css('[aria-current="step"]'));

    expect(badges.length).toBe(10);
    expect(activeBadges.length).toBe(2);
    expect(activeBadges[0].nativeElement.textContent.trim()).toBe('03');
    expect(activeBadges[1].nativeElement.textContent.trim()).toBe('02');
  });
});
