import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { P2pTracking } from '../../../../components/features/procurement-management-3/procurement-subpage-3/sections/p2p-tracking/p2p-tracking';
import { Timeliness } from '../../../../components/features/procurement-management-3/procurement-subpage-3/sections/timeliness/timeliness';
import { ProcurementSubpage3Subfooter } from '../../../../components/features/procurement-management-3/procurement-subpage-3/subfooter/subfooter';

@Component({
  imports: [P2pTracking, Timeliness, ProcurementSubpage3Subfooter],
  selector: 'app-procurement-subpage-3',
  templateUrl: './procurement-subpage-3.html',
  styleUrl: './procurement-subpage-3.css',
})
export class ProcurementSubpage3 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
