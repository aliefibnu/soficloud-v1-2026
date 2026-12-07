import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ManufactureSubcomp1 } from '../../../../components/features/manufacturing-control-5/manufacturing-subpage-5/sections/manufacture-subcomp-1/manufacture-subcomp-1';

@Component({
  imports: [ManufactureSubcomp1],
  selector: 'app-manufacturing-subpage-5',
  templateUrl: './manufacturing-subpage-5.html',
})
export class ManufacturingSubpage5 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
