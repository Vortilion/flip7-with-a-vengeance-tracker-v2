import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TrackerStateService } from '../../services/tracker-state.service';

@Component({
  selector: 'app-insights-panel',
  imports: [DecimalPipe],
  templateUrl: './insights-panel.html',
  styleUrl: './insights-panel.css',
})
export class InsightsPanel {
  readonly tracker = inject(TrackerStateService);
}
