import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ExpenseAndAdvance } from '../../../../components/features/financial-management-1/financial-subpage-1/sections/expense-and-advance/expense-and-advance';
import { Integration } from '../../../../components/features/financial-management-1/financial-subpage-1/sections/integration/integration';
import { RealDashboard } from '../../../../components/features/financial-management-1/financial-subpage-1/sections/real-dashboard/real-dashboard';
import { Subfooter } from '../../../../components/features/financial-management-1/financial-subpage-1/subfooter/subfooter';

@Component({
  imports: [ExpenseAndAdvance, RealDashboard, Integration, Subfooter],
  selector: 'app-financial-subpage-1',
  templateUrl: './financial-subpage-1.html',
  styleUrl: './financial-subpage-1.css',
})
export class FinancialSubpage1 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
