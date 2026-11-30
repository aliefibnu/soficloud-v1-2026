import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Hero } from '../../../components/features/procurement-management-3/hero/hero';
import {
  FeatureTab,
  SectionTabs,
} from '../../../components/features/procurement-management-3/section-tabs/section-tabs';
import { BigFeatures } from '../../../components/features/procurement-management-3/sections/big-features/big-features';
import { TwelveCapability } from '../../../components/features/procurement-management-3/sections/twelve-capability/twelve-capability';
import { P2pTracking } from '../../../components/features/procurement-management-3/sections/p2p-tracking/p2p-tracking';
import { Timeliness } from '../../../components/features/procurement-management-3/sections/timeliness/timeliness';

@Component({
  imports: [Hero, SectionTabs, BigFeatures, TwelveCapability, P2pTracking, Timeliness, TranslatePipe],
  selector: 'app-procurement-management-3',
  templateUrl: './procurement-management-3.html',
})
export class ProcurementManagement3 implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  readonly tabs: readonly FeatureTab[] = [
    {
      id: 'big-features',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.BIG_FEATURES',
      defaultTitle: 'BIG FEATURES',
    },
    {
      id: 'capabilities',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.TWELVE_CAPABILITY',
      defaultTitle: '12 CAPABILITY',
    },
    {
      id: 'p2p-tracking',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.P2P_TRACKING',
      defaultTitle: 'P2P TRACKING',
    },
    {
      id: 'timeliness',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.TIMELINESS',
      defaultTitle: 'TIMELINESS',
    },
    {
      id: 'control-center',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TABS.CONTROL_CENTER',
      defaultTitle: 'CONTROL CENTER',
    },
  ];

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }
}
