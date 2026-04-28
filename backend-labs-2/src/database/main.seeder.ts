import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';

import { Category } from '../categories/entities/category.entity';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class MainSeeder implements Seeder {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,

    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}

  async seed(): Promise<any> {
    await this.productsRepository.clear();
    await this.categoriesRepository.clear();

    const laptops = await this.categoriesRepository.save({
      name: 'Laptops',
      description: 'Portable computers for study and work',
      image: 'https://example.com/images/laptops.jpg',
    });

    const phones = await this.categoriesRepository.save({
      name: 'Phones',
      description: 'Smartphones and mobile devices',
      image: 'https://example.com/images/phones.jpg',
    });

    await this.productsRepository.save([
      {
        name: 'Lenovo IdeaPad 3',
        description: 'Laptop for study',
        price: 24999.99,
        image: 'https://example.com/images/lenovo.jpg',
        category_id: laptops.id,
        category: laptops,
      },
      {
        name: 'ASUS VivoBook',
        description: 'Laptop for work',
        price: 31999.99,
        image: 'https://example.com/images/asus.jpg',
        category_id: laptops.id,
        category: laptops,
      },
      {
        name: 'Samsung Galaxy A55',
        description: 'Android smartphone',
        price: 19999.99,
        image: 'https://example.com/images/samsung.jpg',
        category_id: phones.id,
        category: phones,
      },
    ]);
  }

  async drop(): Promise<any> {
    await this.productsRepository.clear();
    await this.categoriesRepository.clear();
  }
}
