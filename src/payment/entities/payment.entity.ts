import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Rental } from '../../rental/entities/rental.entity';

export enum PaymentMethod {
  CASH = 'cash',
  MPESA = 'mpesa'
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}

@Entity('payment')
export class Payment {
  @PrimaryGeneratedColumn()
  paymentId: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({
    type: 'varchar',  // Changed from 'enum' to 'varchar'
    length: 20,
    default: PaymentMethod.MPESA
  })
  paymentMethod: PaymentMethod;

  @Column({
    type: 'varchar',  // Changed from 'enum' to 'varchar'
    length: 20,
    default: PaymentStatus.PENDING
  })
  paymentStatus: PaymentStatus;

  @Column({ type: 'varchar', length: 255, nullable: true })
  transactionId: string;

  @CreateDateColumn()
  paymentDate: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Rental, rental => rental.payment)
  @JoinColumn({ name: 'rentalId' })
  rental: Rental;

  @Column()
  rentalId: number;
}