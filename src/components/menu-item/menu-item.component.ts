import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuItem, AddOrderItem } from '../../models/menu.model';

@Component({
  selector: 'app-menu-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuItemComponent {
  item = input.required<MenuItem>();
  addToOrder = output<AddOrderItem>();

  isAddingName = signal(false);
  personName = signal('');
  selectedRiceType = signal<'Cơm Trắng' | 'Cơm Rang'>('Cơm Trắng');

  startAdding(): void {
    this.isAddingName.set(true);
  }

  cancelAdd(): void {
    this.isAddingName.set(false);
    this.personName.set('');
    this.selectedRiceType.set('Cơm Trắng');
  }

  confirmAdd(): void {
    const name = this.personName().trim();
    if (name) {
      const order: AddOrderItem = {
        item: this.item(),
        personName: name,
      };

      if (this.item().hasRiceOption) {
        order.riceType = this.selectedRiceType();
      }

      this.addToOrder.emit(order);
      this.cancelAdd();
    }
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'Đ';
  }
}