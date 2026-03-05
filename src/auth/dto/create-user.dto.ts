import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MinLength, MaxLength, Matches } from "class-validator";

export class CreateUserDto {

    @ApiProperty({
        description: "user email, format: xxxx@xxx.com",
        nullable: false,
    })
    @IsString()
    @IsEmail()
    email: string;

    @ApiProperty({
        description: "User password, The password must have a Uppercase, lowercase letter and a number",
        nullable: false,
        minLength: 6
    })
    @IsString()
    @MinLength(6)
    @MaxLength(50)
    @Matches(
        /(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'The password must have a Uppercase, lowercase letter and a number'
    })
    password: string;

    @ApiProperty({
        description: "User fullname",
        nullable: false,
        minLength: 3
    })
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    fullName: string;
}