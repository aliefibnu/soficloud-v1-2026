import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { InventoryManagement4Hero } from '../../../components/features/inventory-management-4/hero/hero';
import { InventoryManagement4FourMainStrengths } from '../../../components/features/inventory-management-4/sections/four-main-strengths/four-main-strengths';
import { InventoryManagement4FurtherControl } from '../../../components/features/inventory-management-4/sections/further-control/further-control';
import { InventoryManagement4Subfooter } from '../../../components/features/inventory-management-4/subfooter/subfooter';

@Component({
  imports: [
    InventoryManagement4Hero,
    InventoryManagement4FourMainStrengths,
    InventoryManagement4FurtherControl,
    InventoryManagement4Subfooter,
  ],
  selector: 'app-inventory-management-4',
  templateUrl: './inventory-management-4.html',
})
export class InventoryManagement4 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
