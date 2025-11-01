import { IsInt, IsDateString, IsNumber, IsNotEmpty, Min, IsPositive } from 'class-validator';

export class CreateRentalDto {
  @IsDateString()
  @IsNotEmpty()
  rentalStartDate: Date;

  @IsDateString()
  @IsNotEmpty()
  rentalEndDate: Date;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  totalAmount: number;

  @IsInt()
  @IsNotEmpty()
  @IsPositive()
  carId: number;

  @IsInt()
  @IsNotEmpty()
  @IsPositive()
  customerId: number;
}