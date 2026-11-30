import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface TimelinessDocumentRow {
  readonly id: string;
  readonly documentKey: string;
  readonly documentDateKey: string;
  readonly createDateKey: string;
  readonly entryGapKey: string;
  readonly status: 'on-time' | 'late';
}

export interface TimelinessHighlightCard {
  readonly id: string;
  readonly number: string;
  readonly titleKey?: string;
  readonly descriptionKey: string;
}

@Component({
  selector: 'app-timeliness',
  imports: [TranslatePipe],
  templateUrl: './timeliness.html',
  styleUrl: './timeliness.css',
  host: {
    class: 'block w-full',
  },
})
export class Timeliness {
  readonly onTimePillGradient = 'linear-gradient(90deg, #0D9596 0%, #10BFC1 100%)';

  readonly documentRows: readonly TimelinessDocumentRow[] = [
    {
      id: 'po',
      documentKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.PO.DOCUMENT',
      documentDateKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.PO.DOCUMENT_DATE',
      createDateKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.PO.CREATE_DATE',
      entryGapKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.PO.ENTRY_GAP',
      status: 'on-time',
    },
    {
      id: 'grn',
      documentKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.GRN.DOCUMENT',
      documentDateKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.GRN.DOCUMENT_DATE',
      createDateKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.GRN.CREATE_DATE',
      entryGapKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.GRN.ENTRY_GAP',
      status: 'late',
    },
    {
      id: 'supplier-invoice',
      documentKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.SUPPLIER_INVOICE.DOCUMENT',
      documentDateKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.SUPPLIER_INVOICE.DOCUMENT_DATE',
      createDateKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.SUPPLIER_INVOICE.CREATE_DATE',
      entryGapKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.ROWS.SUPPLIER_INVOICE.ENTRY_GAP',
      status: 'late',
    },
  ];

  readonly highlightCards: readonly TimelinessHighlightCard[] = [
    {
      id: 'late-entry-detection',
      number: '01',
      descriptionKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.CARDS.CARD_1.DESCRIPTION',
    },
    {
      id: 'receivable-payable',
      number: '02',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.CARDS.CARD_2.TITLE',
      descriptionKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.CARDS.CARD_2.DESCRIPTION',
    },
    {
      id: 'accounting-reports',
      number: '03',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.CARDS.CARD_3.TITLE',
      descriptionKey: 'PROCUREMENT_MANAGEMENT_3.TIMELINESS.CARDS.CARD_3.DESCRIPTION',
    },
  ];
}
