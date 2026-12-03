import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Hero } from '../../../components/features/financial-management-1/hero/hero';
import { FinancialControl } from '../../../components/features/financial-management-1/sections/financial-control/financial-control';
import { TenCapabilities } from '../../../components/features/financial-management-1/sections/ten-capabilities/ten-capabilities';
import { Subfooter } from '../../../components/features/financial-management-1/subfooter/subfooter';

@Component({
  imports: [Hero, FinancialControl, TenCapabilities, Subfooter],
  selector: 'app-financial-management-1',
  templateUrl: './financial-management-1.html',
})
export class FinancialManagement1 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
