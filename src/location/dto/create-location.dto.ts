import { IsString, IsNotEmpty, } from 'class-validator';

export class CreateLocationDto {
  @IsString()
  @IsNotEmpty()
  locationName: string;

  @IsString()
  @IsNotEmpty()
  address: string;

}

