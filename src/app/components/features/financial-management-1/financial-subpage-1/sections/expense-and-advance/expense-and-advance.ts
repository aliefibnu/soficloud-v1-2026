import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/** Supported shelf tab identifiers in the Expense & Advance section. */
export type ExpenseAdvanceTabId = 'reimbursement' | 'cash-advance';

/** Interactive shelf tab metadata and workflow steps displayed on the stage. */
export interface ExpenseAdvanceTab {
  readonly id: ExpenseAdvanceTabId;
  readonly titleKey: string;
  readonly subtitleKey: string;
  readonly flowTitleKey: string;
  readonly steps: readonly ExpenseAdvanceStep[];
}

/** Single SVG illustration metadata for a workflow step card. */
export interface StepIllustrationAsset {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly widthCqi: string;
}

/** Workflow step card rendered in sequential 01-06 DOM order with desktop grid placement. */
export interface ExpenseAdvanceStep {
  readonly id: string;
  readonly number: string;
  readonly titleKey: string;
  readonly subtitleKey: string;
  readonly imageSrc: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly illustrationWidthCqi: string;
  readonly desktopGridClass: string;
}

/** Unique artwork keys across both Reimbursement and Cash Advance workflow steps. */
export type StepIllustrationKey =
  | 'claim-request'
  | 'notification'
  | 'layered-approval'
  | 'monitoring'
  | 'payment'
  | 'account-payable'
  | 'advance-request'
  | 'cash-advance-layered-approval'
  | 'cash-realization'
  | 'usage-recording'
  | 'settlement'
  | 'accounting';

interface StepTemplateConfig {
  readonly id: string;
  readonly number: string;
  readonly translationSegment: string;
  readonly illustrationKey: StepIllustrationKey;
  readonly desktopGridClass: string;
}

export const STEP_ILLUSTRATIONS: Readonly<Record<StepIllustrationKey, StepIllustrationAsset>> = {
  'claim-request': {
    src: '/images/landing/features/1/claim-request.svg',
    width: 224,
    height: 128,
    widthCqi: '59.89cqi',
  },
  notification: {
    src: '/images/landing/features/1/notification.svg',
    width: 209,
    height: 165,
    widthCqi: '55.88cqi',
  },
  'layered-approval': {
    src: '/images/landing/features/1/layered-approval.svg',
    width: 233,
    height: 174,
    widthCqi: '62.30cqi',
  },
  monitoring: {
    src: '/images/landing/features/1/monitoring.svg',
    width: 265,
    height: 160,
    widthCqi: '70.86cqi',
  },
  payment: {
    src: '/images/landing/features/1/payment-1.svg',
    width: 176,
    height: 143,
    widthCqi: '47.06cqi',
  },
  'account-payable': {
    src: '/images/landing/features/1/account-payable-1.svg',
    width: 227,
    height: 142,
    widthCqi: '60.70cqi',
  },
  'advance-request': {
    src: '/images/landing/features/1/advance-request.svg',
    width: 242,
    height: 173,
    widthCqi: '64.71cqi',
  },
  'cash-advance-layered-approval': {
    src: '/images/landing/features/1/layered-approval-1.svg',
    width: 211,
    height: 166,
    widthCqi: '56.42cqi',
  },
  'cash-realization': {
    src: '/images/landing/features/1/cash-realization.svg',
    width: 259,
    height: 160,
    widthCqi: '69.25cqi',
  },
  'usage-recording': {
    src: '/images/landing/features/1/usage-recording.svg',
    width: 233,
    height: 189,
    widthCqi: '62.30cqi',
  },
  settlement: {
    src: '/images/landing/features/1/settlement-1.svg',
    width: 228,
    height: 192,
    widthCqi: '60.96cqi',
  },
  accounting: {
    src: '/images/landing/features/1/accounting.svg',
    width: 207,
    height: 161,
    widthCqi: '55.35cqi',
  },
};

const REIMBURSEMENT_STEP_CONFIGS: readonly StepTemplateConfig[] = [
  {
    id: 'claim-request',
    number: '01',
    translationSegment: 'CLAIM_REQUEST',
    illustrationKey: 'claim-request',
    desktopGridClass: 'lg:col-start-1 lg:row-start-1',
  },
  {
    id: 'notification',
    number: '02',
    translationSegment: 'NOTIFICATION',
    illustrationKey: 'notification',
    desktopGridClass: 'lg:col-start-2 lg:row-start-1',
  },
  {
    id: 'layered-approval',
    number: '03',
    translationSegment: 'LAYERED_APPROVAL',
    illustrationKey: 'layered-approval',
    desktopGridClass: 'lg:col-start-3 lg:row-start-1',
  },
  {
    id: 'monitoring',
    number: '04',
    translationSegment: 'MONITORING',
    illustrationKey: 'monitoring',
    desktopGridClass: 'lg:col-start-3 lg:row-start-2',
  },
  {
    id: 'payment',
    number: '05',
    translationSegment: 'PAYMENT',
    illustrationKey: 'payment',
    desktopGridClass: 'lg:col-start-2 lg:row-start-2',
  },
  {
    id: 'account-payable',
    number: '06',
    translationSegment: 'ACCOUNT_PAYABLE',
    illustrationKey: 'account-payable',
    desktopGridClass: 'lg:col-start-1 lg:row-start-2',
  },
];

const CASH_ADVANCE_STEP_CONFIGS: readonly StepTemplateConfig[] = [
  {
    id: 'advance-request',
    number: '01',
    translationSegment: 'ADVANCE_REQUEST',
    illustrationKey: 'advance-request',
    desktopGridClass: 'lg:col-start-1 lg:row-start-1',
  },
  {
    id: 'layered-approval',
    number: '02',
    translationSegment: 'LAYERED_APPROVAL',
    illustrationKey: 'cash-advance-layered-approval',
    desktopGridClass: 'lg:col-start-2 lg:row-start-1',
  },
  {
    id: 'cash-realization',
    number: '03',
    translationSegment: 'CASH_REALIZATION',
    illustrationKey: 'cash-realization',
    desktopGridClass: 'lg:col-start-3 lg:row-start-1',
  },
  {
    id: 'usage-recording',
    number: '04',
    translationSegment: 'USAGE_RECORDING',
    illustrationKey: 'usage-recording',
    desktopGridClass: 'lg:col-start-1 lg:row-start-2',
  },
  {
    id: 'settlement',
    number: '05',
    translationSegment: 'SETTLEMENT',
    illustrationKey: 'settlement',
    desktopGridClass: 'lg:col-start-2 lg:row-start-2',
  },
  {
    id: 'accounting',
    number: '06',
    translationSegment: 'ACCOUNTING',
    illustrationKey: 'accounting',
    desktopGridClass: 'lg:col-start-3 lg:row-start-2',
  },
];

function buildWorkflowSteps(
  sectionKey: 'REIMBURSEMENT' | 'CASH_ADVANCE',
  configs: readonly StepTemplateConfig[],
): readonly ExpenseAdvanceStep[] {
  const prefix = `FINANCIAL_MANAGEMENT_1.EXPENSE_AND_ADVANCE.${sectionKey}.STEPS`;
  return configs.map((step) => {
    const illustration = STEP_ILLUSTRATIONS[step.illustrationKey];
    return {
      id: step.id,
      number: step.number,
      titleKey: `${prefix}.${step.translationSegment}.TITLE`,
      subtitleKey: `${prefix}.${step.translationSegment}.SUBTITLE`,
      imageSrc: illustration.src,
      imageWidth: illustration.width,
      imageHeight: illustration.height,
      illustrationWidthCqi: illustration.widthCqi,
      desktopGridClass: step.desktopGridClass,
    };
  });
}

@Component({
  selector: 'app-expense-and-advance',
  imports: [NgOptimizedImage, TranslatePipe],
  templateUrl: './expense-and-advance.html',
  styleUrl: './expense-and-advance.css',
  host: {
    class: 'block w-full',
  },
})
export class ExpenseAndAdvance {
  readonly activeTabId = signal<ExpenseAdvanceTabId>('reimbursement');

  readonly tabs: readonly ExpenseAdvanceTab[] = [
    {
      id: 'reimbursement',
      titleKey: 'FINANCIAL_MANAGEMENT_1.EXPENSE_AND_ADVANCE.TABS.REIMBURSEMENT.TITLE',
      subtitleKey: 'FINANCIAL_MANAGEMENT_1.EXPENSE_AND_ADVANCE.TABS.REIMBURSEMENT.SUBTITLE',
      flowTitleKey: 'FINANCIAL_MANAGEMENT_1.EXPENSE_AND_ADVANCE.REIMBURSEMENT.FLOW_TITLE',
      steps: buildWorkflowSteps('REIMBURSEMENT', REIMBURSEMENT_STEP_CONFIGS),
    },
    {
      id: 'cash-advance',
      titleKey: 'FINANCIAL_MANAGEMENT_1.EXPENSE_AND_ADVANCE.TABS.CASH_ADVANCE.TITLE',
      subtitleKey: 'FINANCIAL_MANAGEMENT_1.EXPENSE_AND_ADVANCE.TABS.CASH_ADVANCE.SUBTITLE',
      flowTitleKey: 'FINANCIAL_MANAGEMENT_1.EXPENSE_AND_ADVANCE.CASH_ADVANCE.FLOW_TITLE',
      steps: buildWorkflowSteps('CASH_ADVANCE', CASH_ADVANCE_STEP_CONFIGS),
    },
  ];

  /** Selects a workflow shelf tab and keeps it visible inside horizontal scroll containers. */
  selectTab(tabId: ExpenseAdvanceTabId): void {
    this.activeTabId.set(tabId);
    if (typeof document !== 'undefined') {
      const btn = document.getElementById(`tab-expense-${tabId}`);
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      btn?.scrollIntoView?.({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'nearest',
      });
    }
  }

  /** Handles WAI-ARIA horizontal tablist keyboard navigation with selection following focus. */
  onTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    let nextIndex: number | null = null;
    const total = this.tabs.length;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % total;
        break;
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + total) % total;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = total - 1;
        break;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = this.tabs[nextIndex];
      if (targetTab) {
        this.selectTab(targetTab.id);
        if (typeof document !== 'undefined') {
          document.getElementById(`tab-expense-${targetTab.id}`)?.focus();
        }
      }
    }
  }
}
