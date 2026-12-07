import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface ManufacturingImpactCard {
  readonly id: string;
  readonly titleKey: string;
  readonly descriptionKey: string;
}

@Component({
  selector: 'app-manufacturing-comp-1',
  imports: [TranslatePipe],
  templateUrl: './manufacturing-comp-1.html',
  host: {
    class: 'block w-full bg-white',
  },
})
export class ManufacturingComp1 {
  protected readonly impactCards: readonly ManufacturingImpactCard[] = [
    {
      id: 'sales',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.SALES.TITLE',
      descriptionKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.SALES.DESCRIPTION',
    },
    {
      id: 'procurement',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.PROCUREMENT.TITLE',
      descriptionKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.PROCUREMENT.DESCRIPTION',
    },
    {
      id: 'inventory-warehouse',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.INVENTORY_WAREHOUSE.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.INVENTORY_WAREHOUSE.DESCRIPTION',
    },
    {
      id: 'quality',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.QUALITY.TITLE',
      descriptionKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.QUALITY.DESCRIPTION',
    },
    {
      id: 'financial-management',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.FINANCIAL_MANAGEMENT.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_1.CARDS.FINANCIAL_MANAGEMENT.DESCRIPTION',
    },
  ];
}
