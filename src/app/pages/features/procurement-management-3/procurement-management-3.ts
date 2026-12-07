import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Hero } from '../../../components/features/procurement-management-3/hero/hero';
import { BigFeatures } from '../../../components/features/procurement-management-3/sections/big-features/big-features';
import { TwelveCapability } from '../../../components/features/procurement-management-3/sections/twelve-capability/twelve-capability';
import { ProcurementSubfooter } from '../../../components/features/procurement-management-3/subfooter/subfooter';

@Component({
  imports: [Hero, BigFeatures, TwelveCapability, ProcurementSubfooter],
  selector: 'app-procurement-management-3',
  templateUrl: './procurement-management-3.html',
})
export class ProcurementManagement3 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
