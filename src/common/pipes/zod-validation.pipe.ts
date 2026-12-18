import {
  PipeTransform,
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { ZodType } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodType) {}

  transform(value: unknown) {
    // 1. เอาข้อมูลที่ส่งเข้ามา (value) มาตรวจกับกฎ (this.schema)
    const result = this.schema.safeParse(value);

    // 2. ถ้าตรวจไม่ผ่าน (!result.success) ให้รวบรวมจุดที่ผิดแล้วโยน Error 400
    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.length > 0 ? issue.path.join('.') : 'body',
        message: issue.message,
      }));
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors,
      });
    }

    // 3. ถ้าผ่าน ให้ส่งข้อมูลที่ทำความสะอาดแล้ว (แปลงชนิด + ตัดฟิลด์ส่วนเกิน) ไปต่อ
    return result.data;
  }
}