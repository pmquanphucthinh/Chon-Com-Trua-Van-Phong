
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from './services/menu.service';
import { OrderService } from './services/order.service';
import { MenuItemComponent } from './components/menu-item/menu-item.component';
import { OrderSummaryComponent } from './components/order-summary/order-summary.component';
import { AddOrderItem, MenuItem } from './models/menu.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, MenuItemComponent, OrderSummaryComponent],
  providers: [MenuService, OrderService]
})
export class AppComponent {
  menuService = inject(MenuService);
  orderService = inject(OrderService);

  menuItems = this.menuService.menuItems;
  orderItems = this.orderService.orderItems;
  totalCost = this.orderService.totalCost;

  onAddItem(item: AddOrderItem): void {
    this.orderService.addItem(item);
  }

  onRemoveItem(index: number): void {
    this.orderService.removeItem(index);
  }
}
