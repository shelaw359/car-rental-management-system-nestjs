
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { databaseConfig } from './database/database.config';
import { CarModule } from './car/car.module';
import { CustomerModule } from './customer/customer.module';
import { RentalModule } from './rental/rental.module';
import { PaymentModule } from './payment/payment.module';
import { InsuranceModule } from './insurance/insurance.module';
import { UsersModule } from './users/users.module';
import { ReservationModule } from './reservation/reservation.module';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { LocationModule } from './location/location.module';
import { AuthenticationModule } from './authentication/authentication.module';
import { LoggerModule } from './logger/logger.module'; 
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [databaseConfig],
    }),
    DatabaseModule,
    LoggerModule, 
    AuthenticationModule,
    CarModule,
    CustomerModule,
    RentalModule,
    PaymentModule,
    InsuranceModule,
    ReservationModule,
    MaintenanceModule,
    LocationModule,
    UsersModule,

  ],
})
export class AppModule {}
