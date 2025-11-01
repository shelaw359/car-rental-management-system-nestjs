
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Insurance } from './entities/insurance.entity';
import { CreateInsuranceDto } from './dto/create-insurance.dto';
import { UpdateInsuranceDto } from './dto/update-insurance.dto';

@Injectable()
export class InsuranceService {
  constructor(
    @InjectRepository(Insurance)
    private insuranceRepository: Repository<Insurance>,
  ) {}

  async create(createInsuranceDto: CreateInsuranceDto): Promise<Insurance> {
    // Check if policy number already exists
    const existingPolicy = await this.insuranceRepository.findOne({
      where: { policyNumber: createInsuranceDto.policyNumber }
    });

    if (existingPolicy) {
      throw new ConflictException('Policy number already exists');
    }

    const insurance = this.insuranceRepository.create(createInsuranceDto);
    return await this.insuranceRepository.save(insurance);
  }

  async findAll(): Promise<Insurance[]> {
    return await this.insuranceRepository.find({
      relations: ['car'],
      order: { startDate: 'DESC' }
    });
  }

  async findOne(id: number): Promise<Insurance> {
    const insurance = await this.insuranceRepository.findOne({
      where: { insuranceId: id },
      relations: ['car'],
    });

    if (!insurance) {
      throw new NotFoundException(`Insurance with ID ${id} not found`);
    }

    return insurance;
  }

  async update(id: number, updateInsuranceDto: UpdateInsuranceDto): Promise<Insurance> {
    const insurance = await this.findOne(id);

    // Check if policy number is being updated and already exists
    if (updateInsuranceDto.policyNumber && updateInsuranceDto.policyNumber !== insurance.policyNumber) {
      const existingPolicy = await this.insuranceRepository.findOne({
        where: { policyNumber: updateInsuranceDto.policyNumber }
      });

      if (existingPolicy) {
        throw new ConflictException('Policy number already exists');
      }
    }

    Object.assign(insurance, updateInsuranceDto);
    return await this.insuranceRepository.save(insurance);
  }

  async remove(id: number): Promise<void> {
    const insurance = await this.findOne(id);
    await this.insuranceRepository.remove(insurance);
  }

  async findByCar(carId: number): Promise<Insurance[]> {
    return await this.insuranceRepository.find({
      where: { car: { carId } },
      relations: ['car'],
      order: { startDate: 'DESC' }
    });
  }

  async findByPolicyNumber(policyNumber: string): Promise<Insurance> {
    const insurance = await this.insuranceRepository.findOne({
      where: { policyNumber },
      relations: ['car'],
    });

    if (!insurance) {
      throw new NotFoundException(`Insurance with policy number ${policyNumber} not found`);
    }

    return insurance;
  }

  async findActiveInsurances(): Promise<Insurance[]> {
    const today = new Date();
    return await this.insuranceRepository
      .createQueryBuilder('insurance')
      .leftJoinAndSelect('insurance.car', 'car')
      .where('insurance.startDate <= :today', { today })
      .andWhere('insurance.endDate >= :today', { today })
      .orderBy('insurance.endDate', 'ASC')
      .getMany();
  }

  async findExpiredInsurances(): Promise<Insurance[]> {
    const today = new Date();
    return await this.insuranceRepository
      .createQueryBuilder('insurance')
      .leftJoinAndSelect('insurance.car', 'car')
      .where('insurance.endDate < :today', { today })
      .orderBy('insurance.endDate', 'DESC')
      .getMany();
  }
}