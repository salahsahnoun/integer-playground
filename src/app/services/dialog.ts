import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  private showCreateDialogSource = new Subject<boolean>();
  private showSelectDialogSource = new Subject<{show: boolean, currentNumber: number, index: number}>();

  showCreateDialog$ = this.showCreateDialogSource.asObservable();
  showSelectDialog$ = this.showSelectDialogSource.asObservable();

  openCreateDialog() {
    this.showCreateDialogSource.next(true);
  }

  closeCreateDialog() {
    this.showCreateDialogSource.next(false);
  }

  openSelectDialog(currentNumber: number, index: number) {
    this.showSelectDialogSource.next({show: true, currentNumber, index});
  }

  closeSelectDialog() {
    this.showSelectDialogSource.next({show: false, currentNumber: 0, index: -1});
  }
}