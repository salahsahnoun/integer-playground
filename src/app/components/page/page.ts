import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NumContainerComponent } from '../num-container/num-container';
import { DialogCreateComponent } from '../dialog-create/dialog-create';
import { DialogSelectComponent } from '../dialog-select/dialog-select';
import { DialogService } from '../../services/dialog';

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [CommonModule, NumContainerComponent, DialogCreateComponent, DialogSelectComponent],
  templateUrl: './page.html',
  styleUrls: ['./page.scss']
})
export class PageComponent implements OnInit {
  numbers: number[] = [0, 1, 2, 3, 4];
  showCreateDialog = false;
  showSelectDialog = false;
  selectedNumber = 0;
  selectedIndex = -1;

  constructor(private dialogService: DialogService) {}

  ngOnInit() {
    this.dialogService.showCreateDialog$.subscribe(show => {
      this.showCreateDialog = show;
    });

    this.dialogService.showSelectDialog$.subscribe(data => {
      this.showSelectDialog = data.show;
      this.selectedNumber = data.currentNumber;
      this.selectedIndex = data.index;
    });
  }

  getTotal(): number {
    return this.numbers.reduce((sum, current) => sum + current, 0);
  }

  openCreateDialog() {
    this.dialogService.openCreateDialog();
  }

  closeCreateDialog() {
    this.dialogService.closeCreateDialog();
  }

  addNumber() {
    this.numbers.push(0);
    this.closeCreateDialog();
  }

  openSelectDialog(currentNumber: number, index: number) {
    this.dialogService.openSelectDialog(currentNumber, index);
  }

  closeSelectDialog() {
    this.dialogService.closeSelectDialog();
  }

  updateNumber(index: number, newValue: number) {
    this.numbers[index] = newValue;
  }

  updateNumberFromSelect(index: number, newNumber: number) {
    this.numbers[index] = newNumber;
    this.closeSelectDialog();
  }
}