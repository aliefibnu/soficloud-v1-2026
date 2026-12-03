import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { Subfooter } from './subfooter';

@Component({
  template: '',
})
class DummyTarget {}

describe('SalesManagement2 Main Subfooter', () => {
  let component: Subfooter;
  let fixture: ComponentFixture<Subfooter>;
  let translateService: TranslateService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subfooter],
      providers: [
        provideRouter([{ path: 'fitur/manajemen-penjualan/lanjutan', component: DummyTarget }]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      SALES_MANAGEMENT_2: {
        MAIN_SUBFOOTER: {
          TITLE: 'Satu Alur Penjualan dari Permintaan\nhingga Pengiriman dan Penagihan',
          DESCRIPTION:
            'SOFICloud menghubungkan order-to-cash pipeline, empat perspektif manajemen dalam satu Sales Order,\nserta eksekusi pemenuhan hingga pengiriman dan penagihan dalam satu alur terintegrasi.',
          CTA_LEARN_MORE: 'Pelajari Selengkapnya',
          CTA_SR_CONTEXT: 'alur order-to-cash, perspektif sales order, dan eksekusi pengiriman',
        },
      },
    });
    translateService.setTranslation('en', {
      SALES_MANAGEMENT_2: {
        MAIN_SUBFOOTER: {
          TITLE: 'One Sales Workflow from Demand\nto Delivery and Billing',
          DESCRIPTION:
            'SOFICloud connects the order-to-cash pipeline, four management perspectives on a single Sales Order,\nand fulfillment-to-billing execution in one integrated workflow.',
          CTA_LEARN_MORE: 'Learn More',
          CTA_SR_CONTEXT: 'order-to-cash pipeline, sales order perspectives, and delivery execution',
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(Subfooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the subfooter component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section#subfooter with aria-labelledby and decorative divider below the heading', () => {
    const section = fixture.debugElement.query(By.css('section#subfooter'));
    expect(section).toBeTruthy();
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe('subfooter-heading');

    const heading = fixture.debugElement.query(By.css('h2#subfooter-heading'));
    expect(heading).toBeTruthy();
    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Satu Alur Penjualan dari Permintaan hingga Pengiriman dan Penagihan',
    );

    const divider = fixture.debugElement.query(By.css('[data-testid="subfooter-divider"]'));
    expect(divider).toBeTruthy();
    expect(divider.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(divider.nativeElement.classList.contains('bg-[#365AD2]')).toBe(true);
  });

  it('should render the translated description and localized Learn More CTA link in id and en', async () => {
    const paragraph = fixture.debugElement.query(By.css('p'));
    expect(paragraph.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toContain(
      'SOFICloud menghubungkan order-to-cash pipeline',
    );
    expect(
      fixture.debugElement
        .query(By.css('h2#subfooter-heading'))
        .nativeElement.classList.contains('lg:whitespace-pre-line'),
    ).toBe(true);
    expect(paragraph.nativeElement.classList.contains('lg:whitespace-pre-line')).toBe(true);

    const ctaLink = fixture.debugElement.query(By.css('a[data-testid="subfooter-cta"]'));
    expect(ctaLink).toBeTruthy();
    expect(ctaLink.nativeElement.getAttribute('href')).toBe('/fitur/manajemen-penjualan/lanjutan');
    expect(ctaLink.nativeElement.textContent).toContain('Pelajari Selengkapnya');
    expect(ctaLink.query(By.css('span.sr-only'))?.nativeElement.textContent).toContain(
      'alur order-to-cash, perspektif sales order, dan eksekusi pengiriman',
    );

    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(
      fixture.debugElement
        .query(By.css('h2#subfooter-heading'))
        .nativeElement.textContent.replace(/\s+/g, ' ')
        .trim(),
    ).toBe('One Sales Workflow from Demand to Delivery and Billing');
    expect(ctaLink.nativeElement.textContent).toContain('Learn More');
  });

  it('should navigate to /fitur/manajemen-penjualan/lanjutan when the CTA link is clicked', async () => {
    const ctaLink = fixture.debugElement.query(By.css('a[data-testid="subfooter-cta"]'));
    ctaLink.nativeElement.click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/manajemen-penjualan/lanjutan');
  });
});
