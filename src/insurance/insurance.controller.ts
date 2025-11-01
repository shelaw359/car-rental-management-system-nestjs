
import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  ParseIntPipe,
  HttpCode,
  HttpStatus
} from '@nestjs/common';
import { InsuranceService } from './insurance.service';
import { CreateInsuranceDto } from './dto/create-insurance.dto';
import { UpdateInsuranceDto } from './dto/update-insurance.dto';

@Controller('insurances')
export class InsuranceController {
  constructor(private readonly insuranceService: InsuranceService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createInsuranceDto: CreateInsuranceDto) {
    return this.insuranceService.create(createInsuranceDto);
  }

  @Get()
  findAll() {
    return this.insuranceService.findAll();
  }

  @Get('active')
  findActiveInsurances() {
    return this.insuranceService.findActiveInsurances();
  }

  @Get('expired')
  findExpiredInsurances() {
    return this.insuranceService.findExpiredInsurances();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.insuranceService.findOne(id);
  }

  @Get('car/:carId')
  findByCar(@Param('carId', ParseIntPipe) carId: number) {
    return this.insuranceService.findByCar(carId);
  }

  @Get('policy/:policyNumber')
  findByPolicyNumber(@Param('policyNumber') policyNumber: string) {
    return this.insuranceService.findByPolicyNumber(policyNumber);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateInsuranceDto: UpdateInsuranceDto
  ) {
    return this.insuranceService.update(id, updateInsuranceDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.insuranceService.remove(id);
  }
}