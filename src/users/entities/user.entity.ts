import { Entity, PrimaryGeneratedColumn, Column, OneToMany, OneToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Customer } from '../../customer/entities/customer.entity';

export enum UserRole {
  ADMIN = 'admin',
  CUSTOMER = 'customer',
  STAFF = 'staff'
}

@Entity('user')
export class User {
  @PrimaryGeneratedColumn()
  userId: number;

  @Column({ type: 'varchar', length: 100, nullable: false }) // nullable: false = REQUIRED field
  firstName: string;

  @Column({ type: 'varchar', length: 100, nullable: false }) // nullable: false = REQUIRED field
  lastName: string;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: false }) // nullable: false = REQUIRED field
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: false }) // nullable: false = REQUIRED field
  password: string;

  @Column({ type: 'varchar', length: 20, nullable: true }) // nullable: true = OPTIONAL field
  phoneNumber: string;

  @Column({ type: 'varchar', length: 255, nullable: true }) // nullable: true = OPTIONAL field
  address: string;

  @Column({ type: 'varchar', length: 50, nullable: true }) // nullable: true = OPTIONAL field
  driverLicenseNumber: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: UserRole.CUSTOMER
  })
  role: UserRole;

  @Column({ type: 'bit', default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @OneToOne(() => Customer, (customer) => customer.user)
  customer: Customer;
}