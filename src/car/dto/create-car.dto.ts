// create-car.dto.ts
import { IsString, IsBoolean, IsNumber, IsNotEmpty, IsInt } from 'class-validator';

export class CreateCarDto {
  @IsString()
  @IsNotEmpty()
  carModel: string;

  @IsString()
  @IsNotEmpty()
  carManufacturer: string;

  @IsString()
  @IsNotEmpty()
  year: string;

  @IsString()
  @IsNotEmpty()
  color: string;

  @IsNumber()
  @IsNotEmpty()
  rentalRate: number;

  @IsBoolean()
  availability?: boolean = true;

  @IsInt()
  @IsNotEmpty()
  locationId: number; // Foreign key reference to Location
}