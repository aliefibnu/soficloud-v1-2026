import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { Subfooter } from './subfooter';

describe('SalesManagement2 Subfooter', () => {
  let component: Subfooter;
  let fixture: ComponentFixture<Subfooter>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subfooter],
      providers: [
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      SALES_MANAGEMENT_2: {
        SUBFOOTER: {
          TITLE: 'Satu Sales Order\nEmpat Perspektif Management',
          DESCRIPTION:
            'Diskusikan costing, pricing, credit control, Finished Goods reservation,\nproduction planning, logistics, invoicing, dan collection bersama tim SOFICloud.',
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

  it('should render the decorative top blue divider inside the section', () => {
    const divider = fixture.debugElement.query(By.css('[data-testid="subfooter-divider"]'));

    expect(divider).toBeTruthy();
    expect(divider.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(divider.nativeElement.classList.contains('bg-[#365AD2]')).toBe(true);
    expect(divider.nativeElement.classList.contains('w-full')).toBe(true);
  });

  it('should render the heading and description with translated text', () => {
    const heading = fixture.debugElement.query(By.css('h2#subfooter-heading'));
    const description = fixture.debugElement.query(By.css('p'));

    expect(heading).toBeTruthy();
    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Satu Sales Order Empat Perspektif Management',
    );
    expect(description.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Diskusikan costing, pricing, credit control, Finished Goods reservation, production planning, logistics, invoicing, dan collection bersama tim SOFICloud.',
    );
  });
});
