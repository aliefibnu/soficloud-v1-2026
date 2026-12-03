import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FromShortcomings } from '../../../../components/features/sales-management-2/sales-subpage-2/sections/from-shortcomings/from-shortcomings';
import { OneOrder } from '../../../../components/features/sales-management-2/sales-subpage-2/sections/one-order/one-order';
import { OneSalesOrder } from '../../../../components/features/sales-management-2/sales-subpage-2/sections/one-sales-order/one-sales-order';
import { Subfooter } from '../../../../components/features/sales-management-2/sales-subpage-2/subfooter/subfooter';

@Component({
  imports: [OneOrder, OneSalesOrder, FromShortcomings, Subfooter],
  selector: 'app-sales-subpage-2',
  templateUrl: './sales-subpage-2.html',
  styleUrl: './sales-subpage-2.css',
})
export class SalesSubpage2 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
