import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateMenuDto, UpdateMenuDto } from './schemas/menu.schema.js';
import type { MenuCategory } from './menus.data.js';

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}

  private formatMenu<T extends { price: unknown }>(menu: T) {
    return {
      ...menu,
      price: Number(menu.price),
    };
  }

  private handlePrismaError(error: unknown, id?: number): never {
    const code = (error as { code?: string })?.code;
    if (code === 'P2002') {
      throw new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [
          {
            field: 'sku',
            message: 'SKU นี้ถูกใช้ไปแล้ว',
          },
        ],
      });
    }
    if (code === 'P2025') {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id ?? ''}`.trim());
    }
    throw error;
  }

  async findAll(
    category?: MenuCategory,
    maxPrice?: number,
    page = 1,
    limit = 10,
  ) {
    const where: Record<string, unknown> = {};
    if (category !== undefined) {
      where.category = category;
    }
    if (maxPrice !== undefined) {
      where.price = { lte: maxPrice };
    }

    const [items, total] = await this.prisma.$transaction([
      this.prisma.menu.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'asc' },
      }),
      this.prisma.menu.count({ where }),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));
    return {
      data: items.map((item) => this.formatMenu(item)),
      meta: { page, limit, total, totalPages },
    };
  }

  async search(q: string) {
    const keyword = q.trim();
    const items = await this.prisma.menu.findMany({
      where: {
        name: { contains: keyword },
      },
      orderBy: { id: 'asc' },
    });
    return items.map((item) => this.formatMenu(item));
  }

  async findOne(id: number) {
    const found = await this.prisma.menu.findUnique({ where: { id } });
    if (!found) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return this.formatMenu(found);
  }

  async create(dto: CreateMenuDto) {
    try {
      const created = await this.prisma.menu.create({
        data: {
          name: dto.name.trim(),
          category: dto.category,
          price: dto.price,
          spicyLevel: dto.spicyLevel,
          sku: dto.sku ?? null,
        },
      });
      return this.formatMenu(created);
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async update(id: number, dto: UpdateMenuDto) {
    const current = await this.findOne(id);
    const nextCategory = dto.category ?? current.category;
    const nextSpicy = dto.spicyLevel ?? current.spicyLevel;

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

    try {
      const updated = await this.prisma.menu.update({
        where: { id },
        data: {
          ...(dto.name !== undefined && { name: dto.name.trim() }),
          ...(dto.category !== undefined && { category: dto.category }),
          ...(dto.price !== undefined && { price: dto.price }),
          ...(dto.spicyLevel !== undefined && { spicyLevel: dto.spicyLevel }),
          ...(dto.sku !== undefined && { sku: dto.sku }),
        },
      });
      return this.formatMenu(updated);
    } catch (error) {
      this.handlePrismaError(error, id);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.menu.delete({ where: { id } });
    } catch (error) {
      this.handlePrismaError(error, id);
    }
  }
}