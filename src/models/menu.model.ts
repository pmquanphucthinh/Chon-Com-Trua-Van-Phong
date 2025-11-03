export interface MenuItem {
  id: number;
  name: string;
  price: number;
  hasRiceOption: boolean;
}

export interface OrderItem {
  id: string;
  menuItem: MenuItem;
  personName: string;
  riceType?: 'Cơm Trắng' | 'Cơm Rang';
}

export interface AddOrderItem {
  item: MenuItem;
  personName: string;
  riceType?: 'Cơm Trắng' | 'Cơm Rang';
}