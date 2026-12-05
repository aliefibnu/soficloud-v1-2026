import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { InventoryManagement4Subfooter } from './subfooter';

@Component({ template: '' })
class DummyInventorySubpage {}

describe('InventoryManagement4Subfooter', () => {
  let fixture: ComponentFixture<InventoryManagement4Subfooter>;
  let translateService: TranslateService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryManagement4Subfooter],
      providers: [
        provideRouter([
          { path: 'fitur/manajemen-persediaan/lanjutan', component: DummyInventorySubpage },
        ]),
        provideTranslateService({ fallbackLang: 'id', lang: 'id' }),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      INVENTORY_MANAGEMENT_4: {
        MAIN_SUBFOOTER: {
          TITLE: 'Visibilitas dan Kontrol Persediaan dalam\nSatu Tampilan Terintegrasi',
          DESCRIPTION:
            'SOFICloud menghubungkan proses persediaan dari Receiving hingga Shipment, dengan visibilitas\nlokasi item, posisi stok, beban kerja, dan kendala dalam satu tampilan terintegrasi.',
          CTA_LEARN_MORE: 'Pelajari Selengkapnya',
          CTA_SR_CONTEXT: 'perjalanan persediaan dari receiving hingga shipment',
        },
      },
    });
    translateService.setTranslation('en', {
      INVENTORY_MANAGEMENT_4: {
        MAIN_SUBFOOTER: {
          TITLE: 'Inventory Visibility and Control in\nOne Integrated View',
          DESCRIPTION:
            'SOFICloud connects inventory processes from Receiving to Shipment, with visibility into\nitem locations, stock positions, workloads, and bottlenecks in one integrated view.',
          CTA_LEARN_MORE: 'Learn More',
          CTA_SR_CONTEXT: 'the inventory journey from receiving to shipment',
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(InventoryManagement4Subfooter);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the accessible inventory subfooter and reference copy', () => {
    expect(fixture.componentInstance).toBeTruthy();

    const section = fixture.debugElement.query(By.css('section#inventory-management-4-subfooter'));
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe(
      'inventory-management-4-subfooter-heading',
    );

    const heading = fixture.debugElement.query(
      By.css('h2#inventory-management-4-subfooter-heading'),
    );
    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Visibilitas dan Kontrol Persediaan dalam Satu Tampilan Terintegrasi',
    );
    expect(heading.nativeElement.classList.contains('lg:whitespace-pre-line')).toBe(true);

    const divider = fixture.debugElement.query(
      By.css('[data-testid="inventory-subfooter-divider"]'),
    );
    expect(divider.nativeElement.getAttribute('aria-hidden')).toBe('true');

    const description = fixture.debugElement.query(By.css('p'));
    expect(description.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'SOFICloud menghubungkan proses persediaan dari Receiving hingga Shipment, dengan visibilitas lokasi item, posisi stok, beban kerja, dan kendala dalam satu tampilan terintegrasi.',
    );

    const cta = fixture.debugElement.query(By.css('[data-testid="inventory-subfooter-cta"]'));
    expect(cta.nativeElement.textContent).toContain('Pelajari Selengkapnya');
    expect(cta.nativeElement.getAttribute('href')).toBe('/fitur/manajemen-persediaan/lanjutan');
    expect(cta.query(By.css('.sr-only')).nativeElement.textContent).toContain(
      'perjalanan persediaan dari receiving hingga shipment',
    );
  });

  it('should render localized copy when the active language changes', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const heading = fixture.debugElement.query(
      By.css('h2#inventory-management-4-subfooter-heading'),
    );
    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Inventory Visibility and Control in One Integrated View',
    );
    expect(
      fixture.debugElement.query(By.css('[data-testid="inventory-subfooter-cta"]')).nativeElement
        .textContent,
    ).toContain('Learn More');
  });

  it('should navigate to the inventory subpage when the CTA is activated', async () => {
    fixture.debugElement
      .query(By.css('[data-testid="inventory-subfooter-cta"]'))
      .nativeElement.click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/manajemen-persediaan/lanjutan');
  });
});
