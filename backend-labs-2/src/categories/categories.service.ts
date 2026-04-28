import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate } from 'nestjs-paginate';
import type { Paginated, PaginateQuery } from 'nestjs-paginate';
import { Repository } from 'typeorm';

import { Category } from './entities/category.entity';
import { Product } from '../products/entities/product.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,

    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}

  create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const category = this.categoriesRepository.create(createCategoryDto);
    return this.categoriesRepository.save(category);
  }

  findAll(query: PaginateQuery): Promise<Paginated<Category>> {
    return paginate(query, this.categoriesRepository, {
      sortableColumns: ['id', 'name', 'created_at', 'updated_at'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['id', 'DESC']],
    });
  }

  async findOne(categoryId: number): Promise<Category> {
    const category = await this.categoriesRepository.findOne({
      where: { id: categoryId },
    });

    if (!category) {
      throw new NotFoundException(`Category with id ${categoryId} was not found`);
    }

    return category;
  }

  async findProducts(categoryId: number, query: PaginateQuery): Promise<Paginated<Product>> {
    const category = await this.findOne(categoryId);

    const queryBuilder = this.productsRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .where('category.id = :categoryId', { categoryId: category.id });

    return paginate(query, queryBuilder, {
      sortableColumns: ['id', 'name', 'price', 'created_at', 'updated_at'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['id', 'DESC']],
    });
  }

  async update(categoryId: number, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(categoryId);
    Object.assign(category, updateCategoryDto);
    return this.categoriesRepository.save(category);
  }

  async remove(categoryId: number): Promise<void> {
    const category = await this.findOne(categoryId);
    await this.categoriesRepository.remove(category);
  }
}
