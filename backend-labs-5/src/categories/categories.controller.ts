import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ApiOAuth2, ApiTags } from '@nestjs/swagger';
import { Paginate } from 'nestjs-paginate';
import type { PaginateQuery } from 'nestjs-paginate';
import { Roles } from 'nest-keycloak-connect';

import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@ApiTags('Categories')
@ApiOAuth2(['openid', 'profile', 'email'], 'authorizationCodeAuth')
@ApiOAuth2(['openid', 'profile', 'email'], 'clientCredentialsAuth')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  @Roles({ roles: ['products-app:ProductsApiViewer'] })
  findAll(@Paginate() query: PaginateQuery) {
    return this.categoriesService.findAll(query);
  }

  @Post()
  @Roles({ roles: ['products-app:ProductsApiWriter'] })
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto);
  }

  @Get(':categoryId/products')
  @Roles({ roles: ['products-app:ProductsApiViewer'] })
  findProducts(
    @Param('categoryId', ParseIntPipe) categoryId: number,
    @Paginate() query: PaginateQuery,
  ) {
    return this.categoriesService.findProducts(categoryId, query);
  }

  @Get(':categoryId')
  @Roles({ roles: ['products-app:ProductsApiViewer'] })
  findOne(@Param('categoryId', ParseIntPipe) categoryId: number) {
    return this.categoriesService.findOne(categoryId);
  }

  @Put(':categoryId')
  @Roles({ roles: ['products-app:ProductsApiWriter'] })
  update(
    @Param('categoryId', ParseIntPipe) categoryId: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoriesService.update(categoryId, updateCategoryDto);
  }

  @Delete(':categoryId')
  @Roles({ roles: ['products-app:ProductsApiWriter'] })
  @HttpCode(204)
  remove(@Param('categoryId', ParseIntPipe) categoryId: number) {
    return this.categoriesService.remove(categoryId);
  }
}
