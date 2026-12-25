import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { MenusService } from './menus.service.js';
import {
  CreateMenuSchema,
  MenuIdSchema,
  QueryMenusSchema,
  SearchMenusSchema,
  UpdateMenuSchema,
} from './schemas/menu.schema.js';
import type {
  CreateMenuDto,
  QueryMenusDto,
  SearchMenusDto,
  UpdateMenuDto,
} from './schemas/menu.schema.js';

@Controller('v1/menus')
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema)) query: QueryMenusDto,
  ) {
    return this.menusService.findAll(
      query.category,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchMenusSchema)) query: SearchMenusDto,
  ) {
    return this.menusService.search(query.q);
  }

  @Get(':id')
  findOne(@Param('id', new ZodValidationPipe(MenuIdSchema)) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) body: CreateMenuDto) {
    return this.menusService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', new ZodValidationPipe(MenuIdSchema)) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) body: UpdateMenuDto,
  ) {
    return this.menusService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', new ZodValidationPipe(MenuIdSchema)) id: number) {
    return this.menusService.remove(id);
  }
}