import { ApiProperty } from "@nestjs/swagger";
import { Product } from "src/products/entities";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('users')
export class User {

    @ApiProperty({
        example: "0e807a87-ab14-48ca-9149-1980930dae09",
        description: "user ID, uuid",
        uniqueItems: true
    })
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @ApiProperty({
        example: "juan.perez@example.com",
        description: "user email",
        uniqueItems: true
    })
    @Column('text',{unique:true})
    email:string;

    @ApiProperty({
        example: "juanPerez10",
        description: "user password, The password must have a Uppercase, lowercase letter and a number",
    })
    @Column('text',{
        select:false
    })
    password:string;

    @ApiProperty({
        example: "Juan Pérez",
        description: "user fullname",
    })
    @Column('text')
    fullName:string;

    @ApiProperty({
        example: "true",
        description: "user status",
        default: true
    })
    @Column('bool',{default:true})
    isActive:boolean;

    @ApiProperty({
        example: "0e807a87-ab14-48ca-9149-1980930dae09",
        description: "user roles, authorization",
        isArray: true,
        default: "user"
    })
    @Column('text',{array:true, default:['user']})
    roles:string[];


    @OneToMany(
        () => Product,
        (product) => product.user
    )
    products?: Product[]
}
