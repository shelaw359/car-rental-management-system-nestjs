
import { IsNumber, IsNotEmpty, IsDateString, IsString } from 'class-validator';

export class CreateInsuranceDto {
  @IsNumber()
  @IsNotEmpty()
  carId: number;

  @IsString()
  @IsNotEmpty()
  insuranceProvider: string;

  @IsString()
  @IsNotEmpty()
  policyNumber: string;

  @IsDateString()
  @IsNotEmpty()
  startDate: Date;

  @IsDateString()
  @IsNotEmpty()
  endDate: Date;
}