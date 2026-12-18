export type MenuCategory = 'main' | 'appetizer' | 'drink' | 'dessert';

export interface MenuItem {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}

export const menus: MenuItem[] = [
  { id: 1, name: 'ข้าวผัดกะเพราหมูกรอบ', shop: 'ครัวป้าณี', category: 'main', price: 65, spicyLevel: 3 },
  { id: 2, name: 'ชาไทยเย็น', shop: 'ร้านน้ำป้าแดง', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 3, name: 'บัวลอยไข่หวาน', shop: 'ขนมไทยแม่ศรี', category: 'dessert', price: 45, spicyLevel: 0 },
];