import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Lenovo IdeaPad 3' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Laptop for study and work', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 24999.99 })
  @IsNumber()
  @IsPositive()
  price: number;

  @ApiProperty({
    example: 'https://example.com/images/lenovo.jpg',
    required: false,
  })
  @IsOptional()
  @IsUrl()
  image?: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  category_id: number;
}
