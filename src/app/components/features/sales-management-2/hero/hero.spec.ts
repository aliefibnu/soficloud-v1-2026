import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { Hero } from './hero';

describe('SalesManagement2 Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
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
        HERO: {
          TITLE_LINE_1: 'Sales Management',
          TITLE_LINE_2: 'That Connects',
          TITLE_LINE_3: 'Demand, Cost,',
          TITLE_LINE_4: 'Fulfillment & Revenue',
          DESCRIPTION:
            'SOFICloud automatically connects the entire sales cycle from quotation, Sales Orders, and order fulfillment to delivery, invoicing, and revenue monitoring.',
          BADGE_NUMBER: '02',
          BADGE_LABEL: 'Sales & Order Management',
          ILLUSTRATION_ALT:
            'Illustration of SOFICloud sales order clipboard, process gears, and stacked order documents',
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the hero component', () => {
    expect(component).toBeTruthy();
  });

  it('should render a single h1 heading with all 4 lines, Inter font, and extrabold weight', () => {
    const headings = fixture.debugElement.queryAll(By.css('h1'));
    expect(headings.length).toBe(1);

    const heading = headings[0].nativeElement as HTMLHeadingElement;
    expect(heading.textContent).toContain('Sales Management');
    expect(heading.textContent).toContain('That Connects');
    expect(heading.textContent).toContain('Demand, Cost,');
    expect(heading.textContent).toContain('Fulfillment & Revenue');
    expect(heading.classList.contains('font-inter')).toBe(true);
    expect(heading.classList.contains('font-extrabold')).toBe(true);
    expect(heading.classList.contains('leading-[1.2]')).toBe(true);
    expect(heading.classList.contains('tracking-tight')).toBe(true);
  });

  it('should render the description paragraph with DM Sans font', () => {
    const paragraph = fixture.debugElement.query(By.css('p')).nativeElement as HTMLParagraphElement;
    expect(paragraph.textContent).toContain(
      'SOFICloud automatically connects the entire sales cycle',
    );
    expect(paragraph.classList.contains('font-dm-sans')).toBe(true);
    expect(paragraph.classList.contains('leading-[1.58]')).toBe(true);
  });

  it('should render the module badge with number 02, label, and linear-gradient background', () => {
    const badgeText = fixture.debugElement.nativeElement.textContent;
    expect(badgeText).toContain('02');
    expect(badgeText).toContain('Sales & Order Management');

    const badge = fixture.debugElement.query(By.css('.rounded-lg'));
    expect(badge).toBeTruthy();
    expect(badge.nativeElement.style.background).toContain('linear-gradient');
  });

  it('should apply the full-bleed 180deg linear-gradient background and rounded bottom corners', () => {
    const banner = fixture.debugElement.query(By.css('section > div'));
    expect(banner).toBeTruthy();
    expect(banner.nativeElement.style.background).toContain('linear-gradient');
    expect(banner.nativeElement.style.background).toContain('rgb(237, 243, 251)');
    expect(banner.nativeElement.style.background).toContain('rgb(195, 215, 247)');
    expect(banner.nativeElement.className).toContain('lg:rounded-b-[48px]');
  });

  it('should render all 4 upright SVG illustration layers in aspect-546/531 stage with landing hover animations', () => {
    const stage = fixture.debugElement.query(By.css('.hero-illustration'));
    expect(stage.nativeElement.classList.contains('aspect-546/531')).toBe(true);

    const layers = fixture.debugElement.queryAll(By.css('.hero-illustration .hero-layer'));
    expect(layers.length).toBe(4);

    const images = fixture.debugElement.queryAll(By.css('.hero-illustration img'));
    expect(images.length).toBe(4);

    const clipboard = images.find((img) =>
      img.nativeElement.getAttribute('src')?.includes('Group 10279.svg'),
    );
    const bigGear = images.find((img) =>
      img.nativeElement.getAttribute('src')?.includes('Group 10277.svg'),
    );
    const smallGear = images.find((img) =>
      img.nativeElement.getAttribute('src')?.includes('Group 10276.svg'),
    );
    const boxes = images.find((img) =>
      img.nativeElement.getAttribute('src')?.includes('Group 10275.svg'),
    );

    expect(clipboard).toBeTruthy();
    expect(clipboard?.nativeElement.getAttribute('fetchpriority')).toBe('high');
    expect(clipboard?.nativeElement.getAttribute('alt')).toBe(
      'Illustration of SOFICloud sales order clipboard, process gears, and stacked order documents',
    );
    expect(clipboard?.nativeElement.classList.contains('rotate-[7deg]')).toBe(false);

    for (const decorative of [bigGear, smallGear, boxes]) {
      expect(decorative).toBeTruthy();
      expect(decorative?.nativeElement.getAttribute('alt')).toBe('');
      expect(decorative?.nativeElement.getAttribute('aria-hidden')).toBe('true');
      expect(decorative?.nativeElement.getAttribute('draggable')).toBe('false');
      expect(decorative?.nativeElement.classList.contains('rotate-[7deg]')).toBe(false);
    }

    expect(layers[0].nativeElement.className).toContain('group-hover:scale-[1.02]');
    expect(layers[1].nativeElement.className).toContain('group-hover:rotate-15');
    expect(layers[2].nativeElement.className).toContain('group-hover:-rotate-60');
    expect(layers[3].nativeElement.className).toContain('group-hover:translate-x-1.5');
  });
});
