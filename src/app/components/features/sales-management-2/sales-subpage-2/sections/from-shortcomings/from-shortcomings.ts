import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface ExecutionStep {
  readonly id: string;
  readonly numberKey: string;
  readonly labelKey: string;
  readonly active: boolean;
  readonly activeColor?: string;
}

export interface ExecutionCard {
  readonly id: string;
  readonly headingKey: string;
  readonly descriptionKey: string;
  readonly steps: readonly ExecutionStep[];
}

@Component({
  imports: [TranslatePipe],
  selector: 'app-from-shortcomings',
  styleUrl: './from-shortcomings.css',
  templateUrl: './from-shortcomings.html',
  host: {
    class: 'block w-full',
  },
})
export class FromShortcomings {
  protected readonly connectorGradient =
    'linear-gradient(90deg, #1E37E1 0%, #1C7DD8 69.97%, #6694EB 100%)';

  protected readonly cards: readonly ExecutionCard[] = [
    {
      id: 'demand-to-planning',
      headingKey: 'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.HEADING',
      descriptionKey: 'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.DESCRIPTION',
      steps: [
        {
          id: 'card1-step1',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_01.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_01.LABEL',
          active: false,
        },
        {
          id: 'card1-step2',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_02.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_02.LABEL',
          active: false,
        },
        {
          id: 'card1-step3',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_03.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_03.LABEL',
          active: true,
          activeColor: '#186AD7',
        },
        {
          id: 'card1-step4',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_04.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_04.LABEL',
          active: false,
        },
        {
          id: 'card1-step5',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_05.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.DEMAND_TO_PLANNING.STEPS.STEP_05.LABEL',
          active: false,
        },
      ],
    },
    {
      id: 'packing-to-delivery',
      headingKey: 'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.HEADING',
      descriptionKey: 'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.DESCRIPTION',
      steps: [
        {
          id: 'card2-step1',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_01.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_01.LABEL',
          active: false,
        },
        {
          id: 'card2-step2',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_02.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_02.LABEL',
          active: true,
          activeColor: '#365AD2',
        },
        {
          id: 'card2-step3',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_03.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_03.LABEL',
          active: false,
        },
        {
          id: 'card2-step4',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_04.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_04.LABEL',
          active: false,
        },
        {
          id: 'card2-step5',
          numberKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_05.NUMBER',
          labelKey:
            'SALES_MANAGEMENT_2.FROM_SHORTCOMINGS.CARDS.PACKING_TO_DELIVERY.STEPS.STEP_05.LABEL',
          active: false,
        },
      ],
    },
  ];
}
