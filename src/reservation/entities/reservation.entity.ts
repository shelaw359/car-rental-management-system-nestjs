
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Car } from '../../car/entities/car.entity';
import { Customer } from '../../customer/entities/customer.entity';

@Entity('reservation')
export class Reservation {
  @PrimaryGeneratedColumn()
  reservationId: number;

  @Column({ type: 'date', nullable: false })
  reservationDate: Date;

  @Column({ type: 'date', nullable: false })
  pickupDate: Date;

  @Column({ type: 'date', nullable: false })
  returnDate: Date;

  // reservation has a relationship with carfk, customerfk, and userfk
  @ManyToOne(() => Car, (car) => car.reservations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'carId' })
  car: Car;

  @ManyToOne(() => Customer, (customer) => customer.reservations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'customerId' })
  customer: Customer;


}