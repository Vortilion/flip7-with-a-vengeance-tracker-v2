import { DecimalPipe } from '@angular/common';
import { Component, ElementRef, effect, input, viewChild } from '@angular/core';

@Component({
  selector: 'pass-recommendation-dialog',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './pass-recommendation-dialog.html',
  styleUrl: './pass-recommendation-dialog.css',
})
export class PassRecommendationDialog {
  readonly dangerProbability = input.required<number>();
  readonly shouldWarn = input.required<boolean>();

  private readonly riskDialog = viewChild<ElementRef<HTMLDialogElement>>('riskDialog');
  private warningDismissed = false;

  constructor() {
    effect(() => {
      const shouldWarn = this.shouldWarn();
      const dialog = this.riskDialog()?.nativeElement;

      if (!shouldWarn) {
        this.warningDismissed = false;
        if (dialog?.open) dialog.close();
        return;
      }

      if (!this.warningDismissed && dialog && !dialog.open) dialog.showModal();
    });
  }

  dismiss(): void {
    if (this.shouldWarn()) this.warningDismissed = true;
    const dialog = this.riskDialog()?.nativeElement;
    if (dialog?.open) dialog.close();
  }
}
