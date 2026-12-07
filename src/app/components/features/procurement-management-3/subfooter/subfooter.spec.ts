import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { ProcurementSubfooter } from './subfooter';

@Component({
  template: '',
})
class DummyTarget {}

describe('ProcurementSubfooter', () => {
  let fixture: ComponentFixture<ProcurementSubfooter>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcurementSubfooter],
      providers: [
        provideRouter([
          { path: 'fitur/manajemen-pengadaan/lanjutan', component: DummyTarget },
        ]),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);

    fixture = TestBed.createComponent(ProcurementSubfooter);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the screenshot headline, description, and CTA linked to the procurement subpage', () => {
    const heading = fixture.debugElement.query(By.css('h2#procurement-subfooter-heading'));
    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Keterhubungan satu order dari Inquiry hingga Payment',
    );

    const description = fixture.debugElement.query(By.css('p'));
    expect(description.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'SOFICloud menghubungkan seluruh proses dalam satu Sales Order, mulai dari Inquiry hingga Payment, sehingga setiap tahapan dapat dipantau dan dikelola secara terintegrasi.',
    );

    const cta = fixture.debugElement.query(
      By.css('a[data-testid="procurement-subfooter-cta"]'),
    );
    expect(cta.nativeElement.textContent).toContain('Pelajari Selengkapnya');
    expect(cta.nativeElement.getAttribute('href')).toBe(
      '/fitur/manajemen-pengadaan/lanjutan',
    );
  });

  it('should navigate to the procurement subpage when the CTA is clicked', async () => {
    const cta = fixture.debugElement.query(
      By.css('a[data-testid="procurement-subfooter-cta"]'),
    );
    cta.nativeElement.click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/manajemen-pengadaan/lanjutan');
  });
});
