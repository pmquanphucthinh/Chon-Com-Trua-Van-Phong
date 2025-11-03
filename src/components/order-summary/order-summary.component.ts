import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderItem } from '../../models/menu.model';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-summary.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSummaryComponent {
  orderItems = input.required<OrderItem[]>();
  totalCost = input.required<number>();
  removeItem = output<number>();

  copiedPersonList = signal(false);
  copiedDishList = signal(false);

  onRemoveItem(index: number): void {
    this.removeItem.emit(index);
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN') + 'Đ';
  }

  copyOrderByPerson(): void {
    const orderText = this.orderItems()
      .map(orderItem => {
        const riceInfo = orderItem.riceType ? ` (${orderItem.riceType})` : '';
        return `${orderItem.personName}: ${orderItem.menuItem.name}${riceInfo} - ${this.formatPrice(orderItem.menuItem.price)}`;
      })
      .join('\n');
    
    const fullText = `Danh sách đặt cơm:\n${orderText}\n--------------------\nTổng cộng: ${this.formatPrice(this.totalCost())}`;
    
    navigator.clipboard.writeText(fullText).then(() => {
      this.copiedPersonList.set(true);
      setTimeout(() => this.copiedPersonList.set(false), 2000);
    });
  }

  copyOrderByDish(): void {
    const dishCounts = this.orderItems().reduce((acc, orderItem) => {
      const riceInfo = orderItem.riceType ? ` (${orderItem.riceType})` : '';
      const dishKey = `${orderItem.menuItem.name}${riceInfo}`;
      acc[dishKey] = (acc[dishKey] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const dishText = Object.entries(dishCounts)
      .map(([dishName, count]) => `${dishName} x ${count}`)
      .join('\n');

    const totalDishes = this.orderItems().length;
    const fullText = `Tổng hợp món:\n${dishText}\n--------------------\nTổng số lượng: ${totalDishes} món`;

    navigator.clipboard.writeText(fullText).then(() => {
      this.copiedDishList.set(true);
      setTimeout(() => this.copiedDishList.set(false), 2000);
    });
  }
}