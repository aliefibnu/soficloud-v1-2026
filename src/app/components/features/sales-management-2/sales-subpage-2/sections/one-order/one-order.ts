import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface OneOrderStage {
  readonly id: string;
  readonly numberKey: string;
  readonly titleKey: string;
  readonly subtitleKey: string;
}

const CARD_WIDTH_PX = 135;
const FALLBACK_GAP_PX = 24;
const FALLBACK_VIEWPORT_WIDTH_PX = 1136;
const SWIPE_THRESHOLD_PX = 40;

@Component({
  imports: [TranslatePipe],
  selector: 'app-one-order',
  styleUrl: './one-order.css',
  templateUrl: './one-order.html',
  host: {
    class: 'block w-full',
  },
})
export class OneOrder {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly viewportRef = viewChild<ElementRef<HTMLElement>>('carouselViewport');
  private readonly trackRef = viewChild<ElementRef<HTMLElement>>('pipelineTrack');
  private readonly stageListRef = viewChild<ElementRef<HTMLElement>>('stageList');

  protected readonly pipelineBarGradient =
    'linear-gradient(90deg, #1E37E1 0%, #1C7DD8 69.97%, #6694EB 100%)';

  protected readonly stages: readonly OneOrderStage[] = [
    {
      id: 'stage-01',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_01.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_01.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_01.SUBTITLE',
    },
    {
      id: 'stage-02',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_02.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_02.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_02.SUBTITLE',
    },
    {
      id: 'stage-03',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_03.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_03.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_03.SUBTITLE',
    },
    {
      id: 'stage-04',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_04.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_04.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_04.SUBTITLE',
    },
    {
      id: 'stage-05',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_05.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_05.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_05.SUBTITLE',
    },
    {
      id: 'stage-06',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_06.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_06.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_06.SUBTITLE',
    },
    {
      id: 'stage-07',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_07.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_07.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_07.SUBTITLE',
    },
    {
      id: 'stage-08',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_08.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_08.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_08.SUBTITLE',
    },
    {
      id: 'stage-09',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_09.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_09.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_09.SUBTITLE',
    },
    {
      id: 'stage-10',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_10.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_10.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_10.SUBTITLE',
    },
    {
      id: 'stage-11',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_11.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_11.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_11.SUBTITLE',
    },
    {
      id: 'stage-12',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_12.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_12.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_12.SUBTITLE',
    },
    {
      id: 'stage-13',
      numberKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_13.NUMBER',
      titleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_13.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.ONE_ORDER.STAGES.STAGE_13.SUBTITLE',
    },
  ];

  private readonly fallbackTrackWidth =
    this.stages.length * CARD_WIDTH_PX + (this.stages.length - 1) * FALLBACK_GAP_PX;

  private readonly viewportWidth = signal(FALLBACK_VIEWPORT_WIDTH_PX);
  private readonly trackWidth = signal(this.fallbackTrackWidth);
  private readonly stepPitch = signal(CARD_WIDTH_PX + FALLBACK_GAP_PX);

  readonly stepIndex = signal(0);

  private readonly maxTranslateX = computed(() =>
    Math.max(0, this.trackWidth() - this.viewportWidth()),
  );

  readonly maxSteps = computed(() => {
    const pitch = this.stepPitch();
    const maxOffset = this.maxTranslateX();
    if (pitch <= 0 || maxOffset <= 0) {
      return 0;
    }
    return Math.ceil(maxOffset / pitch);
  });

  readonly translateX = computed(() =>
    Math.min(this.stepIndex() * this.stepPitch(), this.maxTranslateX()),
  );

  readonly canGoPrev = computed(() => this.stepIndex() > 0);
  readonly canGoNext = computed(() => this.stepIndex() < this.maxSteps());

  private touchStartX: number | null = null;
  private touchStartY: number | null = null;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      this.measureCarousel();

      const viewportEl = this.viewportRef()?.nativeElement;
      const trackEl = this.trackRef()?.nativeElement;
      if (typeof ResizeObserver === 'undefined' || (!viewportEl && !trackEl)) {
        return;
      }

      const observer = new ResizeObserver(() => this.measureCarousel());
      if (viewportEl) observer.observe(viewportEl);
      if (trackEl) observer.observe(trackEl);

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  slideNext(): void {
    if (!this.canGoNext()) {
      return;
    }
    this.stepIndex.update((current) => Math.min(current + 1, this.maxSteps()));
  }

  slidePrev(): void {
    if (!this.canGoPrev()) {
      return;
    }
    this.stepIndex.update((current) => Math.max(current - 1, 0));
  }

  protected onViewportKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.slideNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.slidePrev();
    }
  }

  protected onTouchStart(event: TouchEvent): void {
    const touch = event.touches[0];
    if (!touch) return;
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  }

  protected onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null || this.touchStartY === null) {
      return;
    }

    const touch = event.changedTouches[0];
    if (!touch) {
      this.touchStartX = null;
      this.touchStartY = null;
      return;
    }

    const deltaX = touch.clientX - this.touchStartX;
    const deltaY = touch.clientY - this.touchStartY;
    this.touchStartX = null;
    this.touchStartY = null;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      this.slideNext();
    } else {
      this.slidePrev();
    }
  }

  private measureCarousel(): void {
    const viewportEl = this.viewportRef()?.nativeElement;
    const trackEl = this.trackRef()?.nativeElement;
    const stageListEl = this.stageListRef()?.nativeElement;

    if (viewportEl && viewportEl.clientWidth > 0) {
      this.viewportWidth.set(viewportEl.clientWidth);
    }

    if (trackEl && trackEl.scrollWidth > 0) {
      this.trackWidth.set(trackEl.scrollWidth);
    }

    if (stageListEl) {
      const style = window.getComputedStyle(stageListEl);
      const parsedGap = parseFloat(style.columnGap || style.gap || '');
      const gap = Number.isFinite(parsedGap) ? parsedGap : FALLBACK_GAP_PX;
      const firstCard = stageListEl.firstElementChild as HTMLElement | null;
      const cardWidth =
        firstCard && firstCard.offsetWidth > 0 ? firstCard.offsetWidth : CARD_WIDTH_PX;
      this.stepPitch.set(cardWidth + gap);
    }

    const limit = this.maxSteps();
    if (this.stepIndex() > limit) {
      this.stepIndex.set(limit);
    }
  }
}
