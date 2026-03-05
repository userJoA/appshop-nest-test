import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsIn, isIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, MinLength } from "class-validator";

export class CreateProductDto {

    @ApiProperty({
        description: "product title",
        nullable: false,
        minLength: 1,
    })
    @IsString()
    @MinLength(1)
    title: string;

    @ApiProperty({
        description: "product price",
        nullable: true
    })
    @IsNumber()
    @IsPositive()
    @IsOptional()
    price?: number;

    @ApiProperty({
        description: "product description",
        nullable: true
    })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({
        description: "product slug",
        nullable: true
    })
    @IsString()
    @IsOptional()
    slug?: string;

    @ApiProperty({
        description: "product stock",
        nullable: true
    })
    @IsInt()
    @IsPositive()
    @IsOptional()
    stock?: number

    @ApiProperty({
        description: "product sizes: x, xs , m, l, xl, xll  ",
        nullable: false,
        isArray: true
    })
    @IsString({ each: true })
    @IsArray()
    sizes: string[];

    @ApiProperty({
        description: "product gender: men, women, kid, unisex",
        nullable: false,
        isArray: true
    })
    @IsIn(['men', 'women', 'kid', 'unisex'])
    gender: string;

    @ApiProperty({
        description: "product tags",
        nullable: true,
        isArray: true
    })
    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    tags?: string[];

    @ApiProperty({
        description: "product images",
        nullable: true,
        isArray: true
    })
    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    images?: string[];
}
