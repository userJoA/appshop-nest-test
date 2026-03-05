import { BeforeInsert, BeforeUpdate, Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ProductImage } from "./product-image.entity";
import { User } from "src/auth/entities/user.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity({ name: 'products' })
export class Product {
    @ApiProperty({
        example: '0cb15cd7-c877-4252-acde-f27f479f00e9',
        description: 'Product ID',
        uniqueItems: true
    })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({
        example: "Men's Raven Lightweight Hoodie",
        description: 'Product title',
        uniqueItems: true
    })
    @Column('text', {
        unique: true,
    })
    title: string;

    @ApiProperty({
        example: 115,
        description: 'Product price',
    })
    @Column('float', {
        default: 0,
    })
    price: number;

    @ApiProperty({
        example: "Introducing the Tesla Raven Collection. The Men's Raven Lightweight Hoodie has a premium, relaxed silhouette made from a sustainable bamboo cotton blend. The hoodie features subtle thermoplastic polyurethane Tesla logos across the chest and on the sleeve with a french terry interior for versatility in any season. Made from 70% bamboo and 30% cotton.",
        description: 'Product Description',
    })
    @Column('text', {
        nullable: true,
    })
    description: string;

    @ApiProperty({
        example: "men_raven_lightweight_hoodie",
        description: 'Product slug - For Seo Routes',
        uniqueItems: true
    })
    @Column('text', {
        unique: true,
    })
    slug: string;

    @ApiProperty({
        example: 10,
        description: 'Product stock',
    })
    @Column('integer', {
        default: 0,
    })
    stock: number;

    @ApiProperty({
        example: [
            "XS",
            "S",
            "M",
            "L",
            "XL",
            "XXL"
        ],
        description: 'Product sizes',
    })
    @Column('text', {
        array: true,
    })
    sizes: string[];

    @ApiProperty({
        example: "men",
        description: 'Product gender',
    })
    @Column('text')
    gender: string;

    @ApiProperty({
        example: [
            "hoodie"
        ],
        description: 'Product tags',
    })
    @Column('text', {
        array: true,
        nullable: true,
    })
    tags: string[];

    @ApiProperty({
        example: [
            "1740245-00-A_0_2000.jpg",
            "1740245-00-A_1.jpg"
        ],
        description: 'Product images',
    })
    @OneToMany(
        () => ProductImage,
        (productImage) => productImage.product,
        {
            cascade: true,
            eager: true,
        }
    )
    images?: ProductImage[];

    @ManyToOne(
        () => User,
        (user) => user.products
    )
    user: User

    @BeforeInsert()
    checkSlugInsert() {
        if (!this.slug) {
            this.slug = this.title;
        }

        this.slug = this.slug
            .toLowerCase()
            .replaceAll(' ', '_')
            .replaceAll("'", '');
    }

    @BeforeUpdate()
    checkSlugUpdate() {
        if (this.slug === '') {
            this.slug = this.title;
        }
        this.slug = this.slug
            .toLowerCase()
            .replaceAll(' ', '_')
            .replaceAll("'", '');
    }

}
