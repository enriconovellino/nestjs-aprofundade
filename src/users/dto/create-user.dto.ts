import { IsString, MinLength, IsOptional, IsInt, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
    @IsOptional()
    @IsString()
    @MinLength(3)
    name?: string;

    @IsOptional()
    @IsString()
    email?: string;

    @IsOptional()
    @IsString()
    @MinLength(6)
    senha?: string;
}