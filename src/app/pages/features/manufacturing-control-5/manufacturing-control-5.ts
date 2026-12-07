import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ManufacturingControl5Hero } from '../../../components/features/manufacturing-control-5/hero/hero';
import { ManufacturingComp1 } from '../../../components/features/manufacturing-control-5/sections/manufacturing-comp-1/manufacturing-comp-1';
import { ManufacturingComp2 } from '../../../components/features/manufacturing-control-5/sections/manufacturing-comp-2/manufacturing-comp-2';
import { ManufacturingControl5Subfooter } from '../../../components/features/manufacturing-control-5/subfooter/subfooter';

@Component({
  imports: [
    ManufacturingControl5Hero,
    ManufacturingComp1,
    ManufacturingComp2,
    ManufacturingControl5Subfooter,
  ],
  selector: 'app-manufacturing-control-5',
  styles: ``,
  templateUrl: './manufacturing-control-5.html',
})
export class ManufacturingControl5 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
