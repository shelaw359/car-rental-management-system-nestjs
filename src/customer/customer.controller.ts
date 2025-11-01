import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  UseGuards, 
} from '@nestjs/common';
import { CarService } from 'src/car/car.service'; 
import { CreateCarDto } from 'src/car/dto/create-car.dto'; 
import { UpdateCarDto } from 'src/car/dto/update-car.dto'; 
import { JwtAuthGuard } from 'src/guards/jwt-auth-guard'; 
import { RolesGuard } from 'src/guards/roles-guard'; 
import { Roles } from 'src/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity'; 

@Controller('customers')
export class CustomerController {
  constructor(private readonly carService: CarService) {}

  // Admin/Staff only - can create cars
  @UseGuards(JwtAuthGuard, RolesGuard) 
  @Roles(UserRole.ADMIN, UserRole.STAFF) 
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createCarDto: CreateCarDto) {
    return this.carService.create(createCarDto);
  }

  // Public - anyone can view all cars
  @Get()
  findAll() {
    return this.carService.findAll();
  }

  // Public - anyone can view available cars
  @Get('available')
  findAvailable() {
    return this.carService.findAvailable();
  }

  // Public - anyone can view cars by location
  @Get('location/:locationId')
  findByLocation(@Param('locationId', ParseIntPipe) locationId: number) {
    return this.carService.findByLocation(locationId);
  }

  // Public - anyone can view a car
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.carService.findOne(id);
  }

  // Admin/Staff only - can update cars
  @UseGuards(JwtAuthGuard, RolesGuard) 
  @Roles(UserRole.ADMIN, UserRole.STAFF) 
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCarDto: UpdateCarDto
  ) {
    return this.carService.update(id, updateCarDto);
  }

  // Admin only - can delete cars
  @UseGuards(JwtAuthGuard, RolesGuard) 
  @Roles(UserRole.ADMIN) 
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.carService.remove(id);
  }
}