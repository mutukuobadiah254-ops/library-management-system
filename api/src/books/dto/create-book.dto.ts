import {
    IsString,
    IsNotEmpty,
    IsInt,
    IsOptional,
    IsDateString,
    Min,
    MaxLength,
} from 'class-validator';

export class CreateBookDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(200)
    title: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    author: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    isbn: string;

    @IsInt()
    @Min(0)
    totalCopies: number;

    @IsInt()
    @Min(1)
    genreId: number;

    @IsOptional()
    @IsDateString()
    publishedAt?: string;
}