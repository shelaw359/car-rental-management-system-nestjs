import { IsDateString, IsInt, IsNotEmpty } from 'class-validator';

export class CreateReservationDto {
  @IsDateString()
  @IsNotEmpty()
  reservationDate: Date;

  @IsDateString()
  @IsNotEmpty()
  pickupDate: Date;

  @IsDateString()
  @IsNotEmpty()
  returnDate: Date;

  @IsInt()
  @IsNotEmpty()
  carId: number;

  @IsInt()
  @IsNotEmpty()
  customerId: number;
}

