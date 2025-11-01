import { Entity, PrimaryGeneratedColumn, Column, JoinColumn, ManyToOne } from 'typeorm';
import { Car } from '../../car/entities/car.entity';

@Entity('maintenance')
export class Maintenance {
  @PrimaryGeneratedColumn()
  maintenanceId: number;

  @Column({ type: 'date', nullable: false })
  maintenanceDate: Date;

  @Column({ type: 'varchar', length: 255, nullable: false })
  description: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: false })
  cost: number;
// maintenance has a relationship with acar
 @ManyToOne(() => Car, (car) => car.maintenances, { onDelete: 'CASCADE' })
 @JoinColumn({name : 'carId'})
 car: Car;
}

