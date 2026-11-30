import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [NgOptimizedImage, TranslatePipe],
  selector: 'app-hero',
  templateUrl: './hero.html',
  styles: `
    @media (prefers-reduced-motion: reduce) {
      .hero-illustration .hero-layer {
        transition: none !important;
        transform: none !important;
        translate: 0 !important;
        rotate: 0deg !important;
        scale: 1 !important;
      }
    }
  `,
  host: {
    class: 'block w-full',
  },
})
export class Hero {
  readonly heroBackground =
    'linear-gradient(108.08deg, #D7E4FA 12.76%, #EBF2FD 69.26%, rgba(169, 196, 241, 0.4) 111.44%)';
  readonly badgeBackground =
    'conic-gradient(from 19.5deg at 53.25% 48.04%, #FDFDFD -157.5deg, rgba(235, 242, 253, 0.9) 74.42deg, #FDFDFD 202.5deg, rgba(235, 242, 253, 0.9) 434.42deg)';
}
