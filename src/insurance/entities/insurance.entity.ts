import { Entity, PrimaryGeneratedColumn, Column, JoinColumn, ManyToOne } from 'typeorm';
import { Car } from '../../car/entities/car.entity';

@Entity('insurance')
export class Insurance {
  @PrimaryGeneratedColumn()
  insuranceId: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  insuranceProvider: string;

  @Column({ type: 'varchar', length: 50, nullable: false, unique: true })
  policyNumber: string;

  @Column({ type: 'date', nullable: false })
  startDate: Date;

  @Column({ type: 'date', nullable: false })
  endDate: Date;

  //insurance has a relationship with a car fk
@ManyToOne(() => Car, (car) => car.insurances, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'carId' })
car: Car;

}
