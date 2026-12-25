import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { z } from 'zod';

async function bootstrap() {
  z.config(z.locales.th()); // ตั้งค่าข้อความ Error มาตรฐานของ Zod เป็นภาษาไทย
  const app = await NestFactory.create(AppModule);
  app.enableVersioning({ type: VersioningType.URI });
  app.enableShutdownHooks();
await app.listen(process.env.PORT ?? 3000);
}
bootstrap();