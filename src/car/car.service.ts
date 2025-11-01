import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Car } from './entities/car.entity';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { Location } from '../location/entities/location.entity';

@Injectable()
export class CarService {
  constructor(
    @InjectRepository(Car)
    private readonly carRepository: Repository<Car>,
    @InjectRepository(Location)
    private readonly locationRepository: Repository<Location>,
  ) {}

  // ✅ Create a new car
  async create(createCarDto: CreateCarDto): Promise<Car> {
    try {
      // Optional: Check if car already exists (you can customize this logic)
      const existing = await this.carRepository.findOne({
        where: { 
          carModel: createCarDto.carModel,
          carManufacturer: createCarDto.carManufacturer,
          year: createCarDto.year
        },
      });

      if (existing) {
        throw new ConflictException('Car with same model, manufacturer, and year already exists');
      }

      // Verify that the location exists
      const location = await this.locationRepository.findOne({
        where: { locationId: createCarDto.locationId },
      });

      if (!location) {
        throw new NotFoundException(`Location with ID ${createCarDto.locationId} not found`);
      }

      const newCar = this.carRepository.create({
        ...createCarDto,
        location,
      });
      return await this.carRepository.save(newCar);
    } catch (error) {
      if (error instanceof ConflictException || error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error creating car',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ Get all cars
  async findAll(): Promise<Car[]> {
    try {
      return await this.carRepository.find({
        relations: ['location'],
        select: {
          carId: true,
          carModel: true,
          carManufacturer: true,
          year: true,
          color: true,
          rentalRate: true,
          availability: true,
          location: {
            locationId: true,
            locationName: true,
            address: true,
          },
        },
      });
    } catch (error) {
      throw new HttpException(
        'Error fetching cars',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ Get all available cars
  async findAvailable(): Promise<Car[]> {
    try {
      return await this.carRepository.find({
        where: { availability: true },
        relations: ['location'],
        select: {
          carId: true,
          carModel: true,
          carManufacturer: true,
          year: true,
          color: true,
          rentalRate: true,
          availability: true,
          location: {
            locationId: true,
            locationName: true,
            address: true,
          },
        },
      });
    } catch (error) {
      throw new HttpException(
        'Error fetching available cars',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ Get cars by location ID
  async findByLocation(locationId: number): Promise<Car[]> {
    try {
      const location = await this.locationRepository.findOne({
        where: { locationId },
      });

      if (!location) {
        throw new NotFoundException(`Location with ID ${locationId} not found`);
      }

      return await this.carRepository.find({
        where: { location: { locationId } },
        relations: ['location'],
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error fetching cars for location',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ Get available cars by location ID
  async findAvailableByLocationId(locationId: number): Promise<Car[]> {
    try {
      const location = await this.locationRepository.findOne({
        where: { locationId },
      });

      if (!location) {
        throw new NotFoundException(`Location with ID ${locationId} not found`);
      }

      return await this.carRepository.find({
        where: { 
          location: { locationId },
          availability: true 
        },
        relations: ['location'],
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error fetching available cars for location',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ Get one car by ID
  async findOne(id: number): Promise<Car> {
    try {
      const car = await this.carRepository.findOne({ 
        where: { carId: id },
        relations: ['location', 'rentals', 'insurances', 'reservations', 'maintenances'],
      });
      
      if (!car) {
        throw new NotFoundException(`Car with ID ${id} not found`);
      }
      return car;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error fetching car',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ Update a car
  async update(id: number, updateCarDto: UpdateCarDto): Promise<Car> {
    try {
      const existing = await this.carRepository.findOne({ 
        where: { carId: id },
        relations: ['location'],
      });
      
      if (!existing) {
        throw new NotFoundException(`Car with ID ${id} not found`);
      }

      // If updating locationId, verify the location exists
      if (updateCarDto.locationId) {
        const location = await this.locationRepository.findOne({
          where: { locationId: updateCarDto.locationId },
        });

        if (!location) {
          throw new NotFoundException(`Location with ID ${updateCarDto.locationId} not found`);
        }
      }

      await this.carRepository.update(id, updateCarDto);
      const updated = await this.carRepository.findOne({ 
        where: { carId: id },
        relations: ['location'],
      });
      
      if (!updated) {
        throw new NotFoundException(`Car with ID ${id} not found after update`);
      }
      return updated;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error updating car',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ Update car availability
  async updateAvailability(id: number, availability: boolean): Promise<Car> {
    try {
      const existing = await this.carRepository.findOne({ where: { carId: id } });
      if (!existing) {
        throw new NotFoundException(`Car with ID ${id} not found`);
      }

      await this.carRepository.update(id, { availability });
      const updated = await this.carRepository.findOne({ 
        where: { carId: id },
        relations: ['location'],
      });
      
      if (!updated) {
        throw new NotFoundException(`Car with ID ${id} not found after update`);
      }
      return updated;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error updating car availability',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ Delete a car
  async remove(id: number): Promise<string> {
    try {
      const existing = await this.carRepository.findOne({ where: { carId: id } });
      if (!existing) {
        throw new NotFoundException(`Car with ID ${id} not found`);
      }

      const result = await this.carRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`Car with ID ${id} not found`);
      }

      return `Car with ID ${id} deleted successfully`;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error deleting car',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}