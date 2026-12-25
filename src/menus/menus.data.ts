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
  { id: 4, name: 'ต้มยำกุ้งน้ำข้น', shop: 'ครัวป้าณี', category: 'main', price: 120, spicyLevel: 4 },
  { id: 5, name: 'ข้าวซอยไก่', shop: 'ครัวป้าณี', category: 'main', price: 70, spicyLevel: 2 },
  { id: 6, name: 'ส้มตำไทย', shop: 'ร้านแซ่บหน้ามอ', category: 'appetizer', price: 50, spicyLevel: 3 },
  { id: 7, name: 'ปีกไก่ทอดน้ำปลา', shop: 'ร้านแซ่บหน้ามอ', category: 'appetizer', price: 85, spicyLevel: 0 },
  { id: 8, name: 'ชาเขียวนมเย็น', shop: 'ร้านน้ำป้าแดง', category: 'drink', price: 40, spicyLevel: 0 },
  { id: 9, name: 'น้ำมะนาวโซดา', shop: 'ร้านน้ำป้าแดง', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 10, name: 'ข้าวเหนียวมะม่วง', shop: 'ขนมไทยแม่ศรี', category: 'dessert', price: 90, spicyLevel: 0 },
];