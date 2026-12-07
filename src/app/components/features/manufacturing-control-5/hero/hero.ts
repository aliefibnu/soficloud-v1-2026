import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  imports: [NgOptimizedImage, TranslatePipe],
  selector: 'app-manufacturing-control-5-hero',
  templateUrl: './hero.html',
  host: {
    class: 'block w-full',
  },
})
export class ManufacturingControl5Hero {
  private readonly translate = inject(TranslateService);

  protected readonly isEnglish = computed(() => this.translate.currentLang() === 'en');
  protected readonly headingClass = computed(() => {
    const base =
      'max-w-[680px] font-inter font-extrabold text-[#23244E] leading-[1.2] tracking-tight';
    return this.isEnglish()
      ? `${base} text-[32px] sm:text-[40px] md:text-[46px] lg:text-[clamp(34px,3.6vw,52px)]`
      : `${base} text-[34px] sm:text-[44px] md:text-[52px] lg:text-[clamp(44px,4.44vw,64px)]`;
  });
}
