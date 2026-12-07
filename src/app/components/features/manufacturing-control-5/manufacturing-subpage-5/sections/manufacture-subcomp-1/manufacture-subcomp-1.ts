import { Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export type ManufactureAreaTabId =
  | 'master-data'
  | 'planning-scheduling'
  | 'material-planning'
  | 'execution-wip'
  | 'quality-traceability'
  | 'costing-variance';

export interface ManufactureAreaTab {
  readonly id: ManufactureAreaTabId;
  readonly number: string;
  readonly titleKey: string;
  readonly subtitleKey: string;
}

export interface BomComponentItem {
  readonly id: string;
  readonly titleKey: string;
  readonly typeKey: string;
}

export interface PanelHighlightItem {
  readonly id: string;
  readonly titleKey: string;
  readonly descriptionKey: string;
}

export type MasterDataHighlightItem = PanelHighlightItem;

export interface PlanningScheduleDay {
  readonly id: 'mon' | 'tue' | 'wed' | 'thu' | 'fri';
  readonly labelKey: string;
}

export interface PlanningScheduleRow {
  readonly id: string;
  readonly machineMoKey: string;
  readonly statusKey: string;
  readonly srRangeKey: string;
  readonly startPercent: number;
  readonly widthPercent: number;
}

export interface MaterialReadinessMetric {
  readonly id:
    | 'required'
    | 'on-hand'
    | 'reserved'
    | 'available'
    | 'incoming'
    | 'current-shortage';
  readonly labelKey: string;
  readonly valueKey: string;
}

export interface ExecutionProgressRow {
  readonly id: 'assembly' | 'painting' | 'packaging';
  readonly labelKey: string;
  readonly progress: number;
}

export interface QualityInspectionMetric {
  readonly id: 'good-output' | 'ng' | 'ng-rework' | 'ng-scrap';
  readonly labelKey: string;
  readonly valueKey: string;
}

export interface CostingComponentRow {
  readonly id: 'material' | 'labour' | 'overhead';
  readonly componentKey: string;
  readonly standardKey: string;
  readonly actualKey: string;
}

export interface CostingSummaryMetric {
  readonly id: 'unfavourable-variance' | 'actual-gross-profit';
  readonly labelKey: string;
  readonly valueKey: string;
}

@Component({
  imports: [TranslatePipe],
  selector: 'app-manufacture-subcomp-1',
  styleUrl: './manufacture-subcomp-1.css',
  templateUrl: './manufacture-subcomp-1.html',
  host: {
    class: 'block w-full',
  },
})
export class ManufactureSubcomp1 {
  readonly activeTabId = signal<ManufactureAreaTabId>('master-data');

  protected readonly tabs: readonly ManufactureAreaTab[] = [
    {
      id: 'master-data',
      number: '01',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.MASTER_DATA.TITLE',
      subtitleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.MASTER_DATA.SUBTITLE',
    },
    {
      id: 'planning-scheduling',
      number: '02',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.PLANNING_SCHEDULING.TITLE',
      subtitleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.PLANNING_SCHEDULING.SUBTITLE',
    },
    {
      id: 'material-planning',
      number: '03',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.MATERIAL_PLANNING.TITLE',
      subtitleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.MATERIAL_PLANNING.SUBTITLE',
    },
    {
      id: 'execution-wip',
      number: '04',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.EXECUTION_WIP.TITLE',
      subtitleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.EXECUTION_WIP.SUBTITLE',
    },
    {
      id: 'quality-traceability',
      number: '05',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.QUALITY_TRACEABILITY.TITLE',
      subtitleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.QUALITY_TRACEABILITY.SUBTITLE',
    },
    {
      id: 'costing-variance',
      number: '06',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.COSTING_VARIANCE.TITLE',
      subtitleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TABS.COSTING_VARIANCE.SUBTITLE',
    },
  ];

  protected readonly bomComponents: readonly BomComponentItem[] = [
    {
      id: 'wood-board',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.COMPONENTS.WOOD_BOARD.TITLE',
      typeKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.COMPONENTS.WOOD_BOARD.TYPE',
    },
    {
      id: 'table-legs',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.COMPONENTS.TABLE_LEGS.TITLE',
      typeKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.COMPONENTS.TABLE_LEGS.TYPE',
    },
    {
      id: 'paint-packaging',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.COMPONENTS.PAINT_PACKAGING.TITLE',
      typeKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.COMPONENTS.PAINT_PACKAGING.TYPE',
    },
  ];

  protected readonly routingSteps: readonly { readonly id: string; readonly labelKey: string }[] = [
    {
      id: 'assembly',
      labelKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.ROUTING.ASSEMBLY',
    },
    {
      id: 'painting',
      labelKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.ROUTING.PAINTING',
    },
    {
      id: 'packaging',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.ROUTING.PACKAGING',
    },
  ];

  protected readonly highlights: readonly PanelHighlightItem[] = [
    {
      id: 'structure-process',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.HIGHLIGHTS.STRUCTURE_PROCESS.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.HIGHLIGHTS.STRUCTURE_PROCESS.DESCRIPTION',
    },
    {
      id: 'version-uom',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.HIGHLIGHTS.VERSION_UOM.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.HIGHLIGHTS.VERSION_UOM.DESCRIPTION',
    },
    {
      id: 'alternative-cost',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.HIGHLIGHTS.ALTERNATIVE_COST.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MASTER_DATA_PANEL.HIGHLIGHTS.ALTERNATIVE_COST.DESCRIPTION',
    },
  ];

  protected readonly planningDays: readonly PlanningScheduleDay[] = [
    {
      id: 'mon',
      labelKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.DAYS.MON',
    },
    {
      id: 'tue',
      labelKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.DAYS.TUE',
    },
    {
      id: 'wed',
      labelKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.DAYS.WED',
    },
    {
      id: 'thu',
      labelKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.DAYS.THU',
    },
    {
      id: 'fri',
      labelKey: 'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.DAYS.FRI',
    },
  ];

  protected readonly planningScheduleRows: readonly PlanningScheduleRow[] = [
    {
      id: 'm01-mo-01',
      machineMoKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M01.LABEL',
      statusKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M01.STATUS',
      srRangeKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M01.SR_RANGE',
      startPercent: 5.4,
      widthPercent: 30.2,
    },
    {
      id: 'm02-mo-02',
      machineMoKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M02.LABEL',
      statusKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M02.STATUS',
      srRangeKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M02.SR_RANGE',
      startPercent: 27.0,
      widthPercent: 30.2,
    },
    {
      id: 'm03-mo-03',
      machineMoKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M03.LABEL',
      statusKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M03.STATUS',
      srRangeKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.ROWS.M03.SR_RANGE',
      startPercent: 65.2,
      widthPercent: 30.2,
    },
  ];

  protected readonly planningHighlights: readonly PanelHighlightItem[] = [
    {
      id: 'demand-wizard',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.HIGHLIGHTS.DEMAND_WIZARD.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.HIGHLIGHTS.DEMAND_WIZARD.DESCRIPTION',
    },
    {
      id: 'capacity-schedule',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.HIGHLIGHTS.CAPACITY_SCHEDULE.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.HIGHLIGHTS.CAPACITY_SCHEDULE.DESCRIPTION',
    },
    {
      id: 'release-mo',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.HIGHLIGHTS.RELEASE_MO.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.PLANNING_SCHEDULING_PANEL.HIGHLIGHTS.RELEASE_MO.DESCRIPTION',
    },
  ];

  protected readonly materialReadinessMetrics: readonly MaterialReadinessMetric[] = [
    {
      id: 'required',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.REQUIRED.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.REQUIRED.VALUE',
    },
    {
      id: 'on-hand',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.ON_HAND.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.ON_HAND.VALUE',
    },
    {
      id: 'reserved',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.RESERVED.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.RESERVED.VALUE',
    },
    {
      id: 'available',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.AVAILABLE.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.AVAILABLE.VALUE',
    },
    {
      id: 'incoming',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.INCOMING.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.INCOMING.VALUE',
    },
    {
      id: 'current-shortage',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.CURRENT_SHORTAGE.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.METRICS.CURRENT_SHORTAGE.VALUE',
    },
  ];

  protected readonly materialHighlights: readonly PanelHighlightItem[] = [
    {
      id: 'bom-requirement',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.HIGHLIGHTS.BOM_REQUIREMENT.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.HIGHLIGHTS.BOM_REQUIREMENT.DESCRIPTION',
    },
    {
      id: 'clear-availability',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.HIGHLIGHTS.CLEAR_AVAILABILITY.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.HIGHLIGHTS.CLEAR_AVAILABILITY.DESCRIPTION',
    },
    {
      id: 'booking-procurement',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.HIGHLIGHTS.BOOKING_PROCUREMENT.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.MATERIAL_PLANNING_PANEL.HIGHLIGHTS.BOOKING_PROCUREMENT.DESCRIPTION',
    },
  ];

  protected readonly executionProgressRows: readonly ExecutionProgressRow[] = [
    {
      id: 'assembly',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.ROWS.ASSEMBLY.LABEL',
      progress: 100,
    },
    {
      id: 'painting',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.ROWS.PAINTING.LABEL',
      progress: 80,
    },
    {
      id: 'packaging',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.ROWS.PACKAGING.LABEL',
      progress: 60,
    },
  ];

  protected readonly executionHighlights: readonly PanelHighlightItem[] = [
    {
      id: 'material-actual',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.HIGHLIGHTS.MATERIAL_ACTUAL.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.HIGHLIGHTS.MATERIAL_ACTUAL.DESCRIPTION',
    },
    {
      id: 'routing-wip',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.HIGHLIGHTS.ROUTING_WIP.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.HIGHLIGHTS.ROUTING_WIP.DESCRIPTION',
    },
    {
      id: 'progress-completion',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.HIGHLIGHTS.PROGRESS_COMPLETION.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.EXECUTION_WIP_PANEL.HIGHLIGHTS.PROGRESS_COMPLETION.DESCRIPTION',
    },
  ];

  protected readonly qualityInspectionMetrics: readonly QualityInspectionMetric[] = [
    {
      id: 'good-output',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.METRICS.GOOD_OUTPUT.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.METRICS.GOOD_OUTPUT.VALUE',
    },
    {
      id: 'ng',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.METRICS.NG.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.METRICS.NG.VALUE',
    },
    {
      id: 'ng-rework',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.METRICS.NG_REWORK.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.METRICS.NG_REWORK.VALUE',
    },
    {
      id: 'ng-scrap',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.METRICS.NG_SCRAP.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.METRICS.NG_SCRAP.VALUE',
    },
  ];

  protected readonly qualityStageSteps: readonly { readonly id: string; readonly labelKey: string }[] =
    [
      {
        id: 'assembly',
        labelKey:
          'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.STAGES.ASSEMBLY',
      },
      {
        id: 'painting',
        labelKey:
          'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.STAGES.PAINTING',
      },
      {
        id: 'packaging',
        labelKey:
          'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.STAGES.PACKAGING',
      },
    ];

  protected readonly qualityHighlights: readonly PanelHighlightItem[] = [
    {
      id: 'output-loss',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.HIGHLIGHTS.OUTPUT_LOSS.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.HIGHLIGHTS.OUTPUT_LOSS.DESCRIPTION',
    },
    {
      id: 'quality-checkpoint',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.HIGHLIGHTS.QUALITY_CHECKPOINT.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.HIGHLIGHTS.QUALITY_CHECKPOINT.DESCRIPTION',
    },
    {
      id: 'lot-batch',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.HIGHLIGHTS.LOT_BATCH.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.QUALITY_TRACEABILITY_PANEL.HIGHLIGHTS.LOT_BATCH.DESCRIPTION',
    },
  ];

  protected readonly costingRows: readonly CostingComponentRow[] = [
    {
      id: 'material',
      componentKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.MATERIAL.LABEL',
      standardKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.MATERIAL.STANDARD',
      actualKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.MATERIAL.ACTUAL',
    },
    {
      id: 'labour',
      componentKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.LABOUR.LABEL',
      standardKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.LABOUR.STANDARD',
      actualKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.LABOUR.ACTUAL',
    },
    {
      id: 'overhead',
      componentKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.OVERHEAD.LABEL',
      standardKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.OVERHEAD.STANDARD',
      actualKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.ROWS.OVERHEAD.ACTUAL',
    },
  ];

  protected readonly costingSummaryMetrics: readonly CostingSummaryMetric[] = [
    {
      id: 'unfavourable-variance',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.SUMMARY.VARIANCE.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.SUMMARY.VARIANCE.VALUE',
    },
    {
      id: 'actual-gross-profit',
      labelKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.SUMMARY.GROSS_PROFIT.LABEL',
      valueKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.SUMMARY.GROSS_PROFIT.VALUE',
    },
  ];

  protected readonly costingHighlights: readonly PanelHighlightItem[] = [
    {
      id: 'standard-cost-rollup',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.HIGHLIGHTS.STANDARD_ROLLUP.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.HIGHLIGHTS.STANDARD_ROLLUP.DESCRIPTION',
    },
    {
      id: 'actual-journal',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.HIGHLIGHTS.ACTUAL_JOURNAL.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.HIGHLIGHTS.ACTUAL_JOURNAL.DESCRIPTION',
    },
    {
      id: 'variance-profitability',
      titleKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.HIGHLIGHTS.VARIANCE_PROFITABILITY.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.COSTING_VARIANCE_PANEL.HIGHLIGHTS.VARIANCE_PROFITABILITY.DESCRIPTION',
    },
  ];

  selectTab(tabId: ManufactureAreaTabId): void {
    this.activeTabId.set(tabId);
  }

  onTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    const total = this.tabs.length;
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % total;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + total) % total;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = total - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = this.tabs[nextIndex];
    this.selectTab(nextTab.id);

    const currentTarget = event.currentTarget as HTMLElement | null;
    const tablist = currentTarget?.closest('[role="tablist"]');
    const nextButton = tablist?.querySelector<HTMLButtonElement>(
      `button[role="tab"][data-tab-id="${nextTab.id}"]`,
    );
    nextButton?.focus();
  }
}
