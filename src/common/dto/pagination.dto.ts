import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsOptional, IsPositive, Min } from "class-validator";

export class PaginationDto {
    
    @ApiProperty({
        default: 10, description: "number of returned products/rows"
    })
    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    limit?: number;

    @ApiProperty({
        default: 0, description: "number of products/rows skipped before returning response"
    })
    @IsOptional()
    @Min(0)
    @Type(() => Number)
    offset?: number;
}