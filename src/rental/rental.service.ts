
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rental } from './entities/rental.entity';
import { CreateRentalDto } from './dto/create-rental.dto';
import { UpdateRentalDto } from './dto/update-rental.dto';

@Injectable()
export class RentalService {
  constructor(
    @InjectRepository(Rental)
    private rentalRepository: Repository<Rental>,
  ) {}

  async create(createRentalDto: CreateRentalDto): Promise<Rental> {
    const rental = this.rentalRepository.create(createRentalDto);
    return await this.rentalRepository.save(rental);
  }

  async findAll(): Promise<Rental[]> {
    return await this.rentalRepository.find({
      relations: ['car', 'customer', 'payment'],
    });
  }

  async findOne(id: number): Promise<Rental> {
    const rental = await this.rentalRepository.findOne({
      where: { rentalId: id },
      relations: ['car', 'customer', 'payment'],
    });

    if (!rental) {
      throw new NotFoundException(`Rental with ID ${id} not found`);
    }

    return rental;
  }

  async update(id: number, updateRentalDto: UpdateRentalDto): Promise<Rental> {
    const rental = await this.findOne(id);
    Object.assign(rental, updateRentalDto);
    return await this.rentalRepository.save(rental);
  }

  async remove(id: number): Promise<void> {
    const rental = await this.findOne(id);
    await this.rentalRepository.remove(rental);
  }

  async findByCustomer(customerId: number): Promise<Rental[]> {
    return await this.rentalRepository.find({
      where: { customer: { customerId } },
      relations: ['car', 'customer', 'payment'],
    });
  }
}