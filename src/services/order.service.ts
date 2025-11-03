import { Injectable, signal, computed } from '@angular/core';
import { OrderItem, AddOrderItem } from '../models/menu.model';

@Injectable()
export class OrderService {
  orderItems = signal<OrderItem[]>([]);
  
  totalCost = computed(() => {
    return this.orderItems().reduce((total, orderItem) => total + orderItem.menuItem.price, 0);
  });

  addItem(itemToAdd: AddOrderItem): void {
    const newOrderItem: OrderItem = {
        id: crypto.randomUUID(), // For unique tracking in loops
        menuItem: itemToAdd.item,
        personName: itemToAdd.personName,
        riceType: itemToAdd.riceType
    };
    this.orderItems.update(currentItems => [...currentItems, newOrderItem]);
  }

  removeItem(index: number): void {
    this.orderItems.update(currentItems => {
        const updatedItems = [...currentItems];
        updatedItems.splice(index, 1);
        return updatedItems;
    });
  }
}