import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate } from 'nestjs-paginate';
import type { Paginated, PaginateQuery } from 'nestjs-paginate';
import { Repository } from 'typeorm';

import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,

    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const category = await this.categoriesRepository.findOne({
      where: { id: createProductDto.category_id },
    });

    if (!category) {
      throw new NotFoundException(
        `Category with id ${createProductDto.category_id} was not found`,
      );
    }

    const product = this.productsRepository.create({
      name: createProductDto.name,
      description: createProductDto.description,
      price: createProductDto.price,
      image: createProductDto.image,
      category_id: createProductDto.category_id,
      category,
    });

    return this.productsRepository.save(product);
  }

  findAll(query: PaginateQuery): Promise<Paginated<Product>> {
    return paginate(query, this.productsRepository, {
      relations: ['category'],
      sortableColumns: ['id', 'name', 'price', 'created_at', 'updated_at'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['id', 'DESC']],
    });
  }

  async findOne(productId: number): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { id: productId },
      relations: ['category'],
    });

    if (!product) {
      throw new NotFoundException(`Product with id ${productId} was not found`);
    }

    return product;
  }

  async update(productId: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(productId);

    if (updateProductDto.category_id) {
      const category = await this.categoriesRepository.findOne({
        where: { id: updateProductDto.category_id },
      });

      if (!category) {
        throw new NotFoundException(
          `Category with id ${updateProductDto.category_id} was not found`,
        );
      }

      product.category = category;
      product.category_id = updateProductDto.category_id;
    }

    Object.assign(product, {
      name: updateProductDto.name ?? product.name,
      description: updateProductDto.description ?? product.description,
      price: updateProductDto.price ?? product.price,
      image: updateProductDto.image ?? product.image,
    });

    return this.productsRepository.save(product);
  }

  async remove(productId: number): Promise<void> {
    const product = await this.findOne(productId);
    await this.productsRepository.remove(product);
  }
}
