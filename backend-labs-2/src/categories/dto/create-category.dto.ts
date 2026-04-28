import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Laptops' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Portable computers', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'https://example.com/images/laptops.jpg',
    required: false,
  })
  @IsOptional()
  @IsUrl()
  image?: string;
}
