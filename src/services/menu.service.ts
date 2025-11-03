import { Injectable, signal } from '@angular/core';
import { MenuItem } from '../models/menu.model';

@Injectable()
export class MenuService {
  private readonly initialMenuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Đùi Gà Xối Mỡ',
      price: 55000,
      hasRiceOption: true,
    },
    {
      id: 2,
      name: 'Bò Sốt Tiêu Đen',
      price: 40000,
      hasRiceOption: true,
    },
    {
      id: 3,
      name: 'Thịt Gà Xốt Mắm Tỏi',
      price: 40000,
      hasRiceOption: true,
    },
    {
      id: 4,
      name: 'Cơm Thịt Xá Xíu',
      price: 40000,
      hasRiceOption: true,
    },
    {
      id: 5,
      name: 'Cơm Thịt Quay',
      price: 45000,
      hasRiceOption: true,
    },
    {
      id: 6,
      name: 'Cơm Rang Dưa Bò',
      price: 40000,
      hasRiceOption: false,
    },
    {
      id: 7,
      name: 'Cơm Rang Xúc Xích',
      price: 30000,
      hasRiceOption: false,
    },
  ];

  menuItems = signal<MenuItem[]>(this.initialMenuItems);
}