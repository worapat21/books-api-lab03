import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { menus } from './menus.data.js';
import type { MenuItem, MenuCategory } from './menus.data.js';
import type { CreateMenuDto, UpdateMenuDto } from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  private items: MenuItem[] = [...menus];

  findAll(
    category?: MenuCategory,
    maxPrice?: number,
    page = 1,
    limit = 10,
  ) {
    let filtered = [...this.items];
    if (category !== undefined) {
      filtered = filtered.filter((m) => m.category === category);
    }
    if (maxPrice !== undefined) {
      filtered = filtered.filter((m) => m.price <= maxPrice);
    }
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);
    return {
      data,
      meta: { page, limit, total, totalPages },
    };
  }

  search(q: string): MenuItem[] {
    const keyword = q.trim().toLowerCase();
    return this.items.filter(
      (m) =>
        m.name.toLowerCase().includes(keyword) ||
        (m.shop ?? '').toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): MenuItem {
    const found = this.items.find((m) => m.id === id);
    if (!found) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return found;
  }

  create(dto: CreateMenuDto): MenuItem {
    const nextId =
      this.items.length > 0 ? Math.max(...this.items.map((m) => m.id)) + 1 : 1;
    const created = {
      id: nextId,
      name: dto.name.trim(),
      shop: dto.shop.trim(),
      category: dto.category,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    } as MenuItem;
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateMenuDto): MenuItem {
    const current = this.findOne(id);
    const nextCategory = (dto.category ?? current.category) as string;
    const currentRecord = current as unknown as Record<string, unknown>;
    const nextSpicy =
      dto.spicyLevel ?? (typeof currentRecord.spicyLevel === 'number' ? currentRecord.spicyLevel : 0);

    if (
      (nextCategory === 'drink' || nextCategory === 'dessert') &&
      nextSpicy !== 0
    ) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'spicyLevel',
            message:
              'เครื่องดื่ม (drink) และของหวาน (dessert) ต้องมีระดับความเผ็ด (spicyLevel) เป็น 0 เท่านั้น',
          },
        ],
      });
    }

    if (dto.name !== undefined) current.name = dto.name.trim();
    if (dto.shop !== undefined) currentRecord.shop = dto.shop.trim();
    if (dto.category !== undefined) current.category = dto.category as MenuCategory;
    if (dto.price !== undefined) current.price = dto.price;
    if (dto.spicyLevel !== undefined) currentRecord.spicyLevel = dto.spicyLevel;

    return current;
  }

  remove(id: number): void {
    const idx = this.items.findIndex((m) => m.id === id);
    if (idx === -1) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    this.items.splice(idx, 1);
  }
}