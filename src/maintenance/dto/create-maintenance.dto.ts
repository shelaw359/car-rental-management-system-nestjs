
import { IsNumber, IsNotEmpty, IsDateString, IsString, Min } from 'class-validator';

export class CreateMaintenanceDto {
  @IsNumber()
  @IsNotEmpty()
  carId: number;

  @IsDateString()
  @IsNotEmpty()
  maintenanceDate: Date;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  cost: number;
}