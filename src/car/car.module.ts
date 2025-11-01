import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarService } from './car.service';
import { CarController } from './car.controller';
import { Car } from './entities/car.entity';
import { Location } from '../location/entities/location.entity'; 

@Module({
  imports: [TypeOrmModule.forFeature([Car, Location])],
  controllers: [CarController],
  providers: [CarService],
  exports: [CarService],
})
export class CarModule {}

