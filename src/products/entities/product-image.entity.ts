import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "./product.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity({name:'product_images'})
export class ProductImage {
    @ApiProperty({
        example: "e178cf1f-cb0b-4466-8e83-96a4cd1252ec",
        description: "product image Id",
    })
    @PrimaryGeneratedColumn('increment')
    id: string;

    @ApiProperty({
        example:"1740176-00-A_0_2000.jpg",
        description: "product image url"
    })
    @Column('text')
    url: string;

    @ManyToOne(
        () => Product,
        (product) => product.images,
        { 
            onDelete: 'CASCADE',
        }
    )
    product: Product;
}