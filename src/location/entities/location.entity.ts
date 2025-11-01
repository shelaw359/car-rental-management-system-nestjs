import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Car } from '../../car/entities/car.entity';

@Entity('location')
export class Location {
  @PrimaryGeneratedColumn()
  locationId: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  locationName: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  address: string;

  @OneToMany(() => Car, (car) => car.location)
  cars: Car[];
}