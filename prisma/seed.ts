import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { books } from '../src/books/books.data.js';
import { menus } from '../src/menus/menus.data.js';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });

try {
  await prisma.$transaction(async (tx) => {
    for (const book of books) {
      await tx.book.upsert({
        where: { id: book.id },
        create: book,
        update: {},
      });
    }

    for (const menu of menus) {
      await tx.menu.upsert({
        where: { id: menu.id },
        create: {
          id: menu.id,
          name: menu.name,
          category: menu.category,
          price: menu.price,
          spicyLevel: menu.spicyLevel,
        },
        update: {},
      });
    }
  });

  console.log('ข้อมูลตั้งต้นพร้อมแล้ว:', books.length, 'books,', menus.length, 'menus');
} finally {
  await prisma.$disconnect();
}