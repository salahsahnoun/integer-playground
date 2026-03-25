import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-num-container',
  standalone: true,
  imports: [],
  templateUrl: './num-container.html',
  styleUrls: ['./num-container.scss']
})
export class NumContainerComponent {
  @Input() number: number = 0;
  @Input() index: number = 0;
  @Output() numberChange = new EventEmitter<{index: number, value: number}>();
  @Output() openSelect = new EventEmitter<{currentNumber: number, index: number}>(); // Changé de openSelectDialog à openSelect

  calculateSquare() {
    const square = this.number * this.number;
    this.numberChange.emit({index: this.index, value: square});
  }

  openSelectMethod() { // Renommé pour éviter la confusion
    this.openSelect.emit({currentNumber: this.number, index: this.index});
  }
}