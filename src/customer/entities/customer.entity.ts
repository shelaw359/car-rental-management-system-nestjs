
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, OneToOne, JoinColumn } from 'typeorm';
import { Rental } from '../../rental/entities/rental.entity';
import { Reservation } from '../../reservation/entities/reservation.entity';
import { User } from '../../users/entities/user.entity';

@Entity('customer')
export class Customer {
  @PrimaryGeneratedColumn()
  customerId: number;

  @Column({ type: 'varchar', length: 100, nullable: false })
  firstName: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  lastName: string;

  @Column({ type: 'varchar', length: 20, nullable: false })
  phoneNumber: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  address: string;
 
  // CUSTOMER and rental FK and reservation FK
  @OneToMany(() => Rental, (rental) => rental.customer)
  rentals: Rental[];

  @OneToMany(() => Reservation, (reservation) => reservation.customer)
  reservations: Reservation[];

  // Relationship with User
  @OneToOne(() => User, (user) => user.customer, { cascade: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;
}