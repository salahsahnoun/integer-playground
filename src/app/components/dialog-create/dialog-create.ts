import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-dialog-create',
  standalone: true,
  imports: [],
  templateUrl: './dialog-create.html',
  styleUrl: './dialog-create.scss'
})
export class DialogCreateComponent {
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  onConfirm() {
    this.confirm.emit();
  }

  onCancel() {
    this.cancel.emit();
  }
}