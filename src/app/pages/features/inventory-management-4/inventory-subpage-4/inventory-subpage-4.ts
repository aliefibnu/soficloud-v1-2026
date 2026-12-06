import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { InventorySubcomp1 } from '../../../../components/features/inventory-management-4/inventory-subpage-4/sections/inventory-subcomp-1/inventory-subcomp-1';
import { InventorySubcomp2 } from '../../../../components/features/inventory-management-4/inventory-subpage-4/sections/inventory-subcomp-2/inventory-subcomp-2';
import { InventorySubcomp3 } from '../../../../components/features/inventory-management-4/inventory-subpage-4/sections/inventory-subcomp-3/inventory-subcomp-3';
import { InventorySubpage4Subfooter } from '../../../../components/features/inventory-management-4/inventory-subpage-4/subfooter/subfooter';

@Component({
  imports: [InventorySubcomp1, InventorySubcomp2, InventorySubcomp3, InventorySubpage4Subfooter],
  selector: 'app-inventory-subpage-4',
  templateUrl: './inventory-subpage-4.html',
  styleUrl: './inventory-subpage-4.css',
})
export class InventorySubpage4 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
