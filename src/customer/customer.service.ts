import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity'; // Correct import
import { CreateCustomerDto } from './dto/create-customer.dto'; // Correct import
import { UpdateCustomerDto } from './dto/update-customer.dto'; // Correct import

@Injectable()
export class CustomerService { // Should be CustomerService, not RentalService
  constructor(
    @InjectRepository(Customer) // Should be Customer, not Rental
    private customerRepository: Repository<Customer>, // Should be Customer, not Rental
  ) {}

  async create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    const customer = this.customerRepository.create(createCustomerDto);
    return await this.customerRepository.save(customer);
  }

  async findAll(): Promise<Customer[]> {
    return await this.customerRepository.find({
      relations: ['rentals', 'reservations'], // Add appropriate relations
    });
  }

  async findOne(id: number): Promise<Customer> {
    const customer = await this.customerRepository.findOne({
      where: { customerId: id },
      relations: ['rentals', 'reservations'], // Add appropriate relations
    });

    if (!customer) {
      throw new NotFoundException(`Customer with ID ${id} not found`);
    }

    return customer;
  }

  async update(id: number, updateCustomerDto: UpdateCustomerDto): Promise<Customer> {
    const customer = await this.findOne(id);
    Object.assign(customer, updateCustomerDto);
    return await this.customerRepository.save(customer);
  }

  async remove(id: number): Promise<void> {
    const customer = await this.findOne(id);
    await this.customerRepository.remove(customer);
  }
}