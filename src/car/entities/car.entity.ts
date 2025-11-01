import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Rental } from '../../rental/entities/rental.entity';
import { Insurance } from '../../insurance/entities/insurance.entity';
import { Reservation } from '../../reservation/entities/reservation.entity';
import { Maintenance } from '../../maintenance/entities/maintenance.entity';
import { Location } from '../../location/entities/location.entity';


@Entity('car')
export class Car {
  @PrimaryGeneratedColumn()
     carId: number;

    @Column({type: 'varchar', length: 255, nullable: false})
    carModel: string;

    @Column({type: 'varchar', length: 255, nullable: false})
    carManufacturer: string;

     @Column({type: 'varchar', length: 10, nullable: false})
    year: string;

    @Column({type: 'varchar', length: 100, nullable: false})
    color: string;

    @Column('decimal', { precision: 10, scale: 2 , nullable: false})
    rentalRate: number;
  
     @Column({
    type: 'bit',
    default: true,
    })
    availability: boolean;

    @Column({ nullable: false })
    locationId: number;

    

    // car has relationship with rental FK, insurance FK, reservation FK, maintenance FK and location FK.
    
    @ManyToOne(() => Location)
    @JoinColumn({ name: 'locationId' })
    location: Location;

    @OneToMany(() => Rental, (rental) => rental.car)
    rentals: Rental[];

    @OneToMany(() => Insurance, (insurance) => insurance.car)
    insurances: Insurance[];

    @OneToMany(() => Reservation, (reservation) => reservation.car)
    reservations: Reservation[];

    @OneToMany(() => Maintenance, (maintenance) => maintenance.car)
    maintenances: Maintenance[];

}