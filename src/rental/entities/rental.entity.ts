
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, OneToOne} from 'typeorm';
import { Car } from '../../car/entities/car.entity';
import { Customer } from '../../customer/entities/customer.entity';
import { Payment } from '../../payment/entities/payment.entity';

@Entity('rental')
export class Rental {
  @PrimaryGeneratedColumn()
  rentalId: number;

  @Column({ type: 'date', nullable: false })
  rentalStartDate: Date;

  @Column({ type: 'date', nullable: false })
  rentalEndDate: Date;

  @Column('decimal', { precision: 10, scale: 2, nullable: false })
  totalAmount: number;

  // rental relate with car FK, customer FK, user FK
  @ManyToOne(() => Car, (car) => car.rentals, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'carId' })
  car: Car;

  @ManyToOne(() => Customer, (customer) => customer.rentals, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'customerId' })
  customer: Customer;

  @OneToOne(() => Payment, (payment) => payment.rental, { cascade: true })
  @JoinColumn()
  payment: Payment;
}