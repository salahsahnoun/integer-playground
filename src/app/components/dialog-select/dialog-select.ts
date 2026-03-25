import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dialog-select',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dialog-select.html',
  styleUrl: './dialog-select.scss'
})
export class DialogSelectComponent {
  @Input() currentNumber: number = 0;
  @Input() index: number = -1;
  @Output() select = new EventEmitter<{index: number, newNumber: number}>();
  @Output() cancel = new EventEmitter<void>();

  getNumberRange(): number[] {
    return [this.currentNumber, this.currentNumber + 1, this.currentNumber + 2, this.currentNumber + 3, this.currentNumber + 4];
  }

  onSelect(newNumber: number) {
    this.select.emit({index: this.index, newNumber: newNumber});
  }

  onCancel() {
    this.cancel.emit();
  }
}