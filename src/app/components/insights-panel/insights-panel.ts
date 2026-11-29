import { DecimalPipe } from '@angular/common';
import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { TrackerStateService } from '../../services/tracker-state.service';

@Component({
  selector: 'app-insights-panel',
  imports: [DecimalPipe],
  templateUrl: './insights-panel.html',
  styleUrl: './insights-panel.css',
})
export class InsightsPanel {
  readonly tracker = inject(TrackerStateService);
  private readonly riskDialog = viewChild<ElementRef<HTMLDialogElement>>('riskDialog');
  private warningDismissed = false;

  constructor() {
    effect(() => {
      const shouldWarn = this.tracker.recommendation().level === 'warn';
      const dialog = this.riskDialog()?.nativeElement;

      if (!shouldWarn) {
        this.warningDismissed = false;
        if (dialog?.open) dialog.close();
        return;
      }

      if (!this.warningDismissed && dialog && !dialog.open) dialog.showModal();
    });
  }

  dismissRiskDialog(): void {
    if (this.tracker.recommendation().level === 'warn') this.warningDismissed = true;
    const dialog = this.riskDialog()?.nativeElement;
    if (dialog?.open) dialog.close();
  }
}
