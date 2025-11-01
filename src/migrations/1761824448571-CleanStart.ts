import { MigrationInterface, QueryRunner } from "typeorm";

export class CleanStart1761824448571 implements MigrationInterface {
    name = 'CleanStart1761824448571'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "insurance" ("insuranceId" int NOT NULL IDENTITY(1,1), "insuranceProvider" varchar(255) NOT NULL, "policyNumber" varchar(50) NOT NULL, "startDate" date NOT NULL, "endDate" date NOT NULL, "carId" int, CONSTRAINT "UQ_728487e62418607fee7d5d751d1" UNIQUE ("policyNumber"), CONSTRAINT "PK_392a0dfe563f19b9a57a8163e72" PRIMARY KEY ("insuranceId"))`);
        await queryRunner.query(`CREATE TABLE "reservation" ("reservationId" int NOT NULL IDENTITY(1,1), "reservationDate" date NOT NULL, "pickupDate" date NOT NULL, "returnDate" date NOT NULL, "carId" int, "customerId" int, CONSTRAINT "PK_afb522c4e412047329fd5806dc2" PRIMARY KEY ("reservationId"))`);
        await queryRunner.query(`CREATE TABLE "maintenance" ("maintenanceId" int NOT NULL IDENTITY(1,1), "maintenanceDate" date NOT NULL, "description" varchar(255) NOT NULL, "cost" decimal(10,2) NOT NULL, "carId" int, CONSTRAINT "PK_2923739e1d5d8501a05c99b18c4" PRIMARY KEY ("maintenanceId"))`);
        await queryRunner.query(`CREATE TABLE "location" ("locationId" int NOT NULL IDENTITY(1,1), "locationName" varchar(255) NOT NULL, "address" varchar(255) NOT NULL, CONSTRAINT "PK_8b51e14a3447c3df460c1907acb" PRIMARY KEY ("locationId"))`);
        await queryRunner.query(`CREATE TABLE "car" ("carId" int NOT NULL IDENTITY(1,1), "carModel" varchar(255) NOT NULL, "carManufacturer" varchar(255) NOT NULL, "year" varchar(10) NOT NULL, "color" varchar(100) NOT NULL, "rentalRate" decimal(10,2) NOT NULL, "availability" bit NOT NULL CONSTRAINT "DF_b1a59a856dec266ec9dbba11d07" DEFAULT 1, "locationId" int NOT NULL, CONSTRAINT "PK_9b83bc68cae15ad2220cdb9432a" PRIMARY KEY ("carId"))`);
        await queryRunner.query(`CREATE TABLE "payment" ("paymentId" int NOT NULL IDENTITY(1,1), "amount" decimal(10,2) NOT NULL, "paymentMethod" varchar(20) NOT NULL CONSTRAINT "DF_7a668a5ec0f5e6c671276a53c28" DEFAULT 'mpesa', "paymentStatus" varchar(20) NOT NULL CONSTRAINT "DF_ef252bae0ae25a3123b23d458a9" DEFAULT 'pending', "transactionId" varchar(255), "paymentDate" datetime2 NOT NULL CONSTRAINT "DF_1f0d1f09023ee4164f27248ac98" DEFAULT getdate(), "updatedAt" datetime2 NOT NULL CONSTRAINT "DF_231d72f5d91fe7462496f26f520" DEFAULT getdate(), "rentalId" int NOT NULL, CONSTRAINT "PK_67ee4523b649947b6a7954dc673" PRIMARY KEY ("paymentId"))`);
        await queryRunner.query(`CREATE TABLE "rental" ("rentalId" int NOT NULL IDENTITY(1,1), "rentalStartDate" date NOT NULL, "rentalEndDate" date NOT NULL, "totalAmount" decimal(10,2) NOT NULL, "carId" int, "customerId" int, "paymentPaymentId" int, CONSTRAINT "PK_3731f2e5917fd09bfa293f93a6b" PRIMARY KEY ("rentalId"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "REL_554cb7a862e6929497d84cfdbf" ON "rental" ("paymentPaymentId") WHERE "paymentPaymentId" IS NOT NULL`);
        await queryRunner.query(`CREATE TABLE "customer" ("customerId" int NOT NULL IDENTITY(1,1), "firstName" varchar(100) NOT NULL, "lastName" varchar(100) NOT NULL, "phoneNumber" varchar(20) NOT NULL, "address" varchar(255) NOT NULL, "userId" int, CONSTRAINT "PK_71302d30c27acbf513b3d74f81c" PRIMARY KEY ("customerId"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "REL_3f62b42ed23958b120c235f74d" ON "customer" ("userId") WHERE "userId" IS NOT NULL`);
        await queryRunner.query(`CREATE TABLE "user" ("userId" int NOT NULL IDENTITY(1,1), "firstName" varchar(100) NOT NULL, "lastName" varchar(100) NOT NULL, "email" varchar(255) NOT NULL, "password" varchar(255) NOT NULL, "phoneNumber" varchar(20), "address" varchar(255), "driverLicenseNumber" varchar(50), "role" varchar(20) NOT NULL CONSTRAINT "DF_6620cd026ee2b231beac7cfe578" DEFAULT 'customer', "isActive" bit NOT NULL CONSTRAINT "DF_fde2ce12ab12b02ae583dd76c7c" DEFAULT 1, "createdAt" datetime2 NOT NULL CONSTRAINT "DF_e11e649824a45d8ed01d597fd93" DEFAULT getdate(), "updatedAt" datetime2 NOT NULL CONSTRAINT "DF_80ca6e6ef65fb9ef34ea8c90f42" DEFAULT getdate(), CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "PK_d72ea127f30e21753c9e229891e" PRIMARY KEY ("userId"))`);
        await queryRunner.query(`ALTER TABLE "insurance" ADD CONSTRAINT "FK_6dd4ee3a8aee6ce2eabe7a56c35" FOREIGN KEY ("carId") REFERENCES "car"("carId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "reservation" ADD CONSTRAINT "FK_2d51eea28bf301076d640182058" FOREIGN KEY ("carId") REFERENCES "car"("carId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "reservation" ADD CONSTRAINT "FK_7dce8a5a6907476eba30fedde91" FOREIGN KEY ("customerId") REFERENCES "customer"("customerId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "maintenance" ADD CONSTRAINT "FK_6c511176ffbc21a7698e0cc72c4" FOREIGN KEY ("carId") REFERENCES "car"("carId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "car" ADD CONSTRAINT "FK_b9da50dcb32174bc8d7629292b0" FOREIGN KEY ("locationId") REFERENCES "location"("locationId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "payment" ADD CONSTRAINT "FK_91237e89951409b1a51e3cde810" FOREIGN KEY ("rentalId") REFERENCES "rental"("rentalId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "rental" ADD CONSTRAINT "FK_7ac6d039d8d83c9b38cd51cefbf" FOREIGN KEY ("carId") REFERENCES "car"("carId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "rental" ADD CONSTRAINT "FK_def55ab51eed32ed8267ac956bb" FOREIGN KEY ("customerId") REFERENCES "customer"("customerId") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "rental" ADD CONSTRAINT "FK_554cb7a862e6929497d84cfdbf6" FOREIGN KEY ("paymentPaymentId") REFERENCES "payment"("paymentId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "customer" ADD CONSTRAINT "FK_3f62b42ed23958b120c235f74df" FOREIGN KEY ("userId") REFERENCES "user"("userId") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "customer" DROP CONSTRAINT "FK_3f62b42ed23958b120c235f74df"`);
        await queryRunner.query(`ALTER TABLE "rental" DROP CONSTRAINT "FK_554cb7a862e6929497d84cfdbf6"`);
        await queryRunner.query(`ALTER TABLE "rental" DROP CONSTRAINT "FK_def55ab51eed32ed8267ac956bb"`);
        await queryRunner.query(`ALTER TABLE "rental" DROP CONSTRAINT "FK_7ac6d039d8d83c9b38cd51cefbf"`);
        await queryRunner.query(`ALTER TABLE "payment" DROP CONSTRAINT "FK_91237e89951409b1a51e3cde810"`);
        await queryRunner.query(`ALTER TABLE "car" DROP CONSTRAINT "FK_b9da50dcb32174bc8d7629292b0"`);
        await queryRunner.query(`ALTER TABLE "maintenance" DROP CONSTRAINT "FK_6c511176ffbc21a7698e0cc72c4"`);
        await queryRunner.query(`ALTER TABLE "reservation" DROP CONSTRAINT "FK_7dce8a5a6907476eba30fedde91"`);
        await queryRunner.query(`ALTER TABLE "reservation" DROP CONSTRAINT "FK_2d51eea28bf301076d640182058"`);
        await queryRunner.query(`ALTER TABLE "insurance" DROP CONSTRAINT "FK_6dd4ee3a8aee6ce2eabe7a56c35"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP INDEX "REL_3f62b42ed23958b120c235f74d" ON "customer"`);
        await queryRunner.query(`DROP TABLE "customer"`);
        await queryRunner.query(`DROP INDEX "REL_554cb7a862e6929497d84cfdbf" ON "rental"`);
        await queryRunner.query(`DROP TABLE "rental"`);
        await queryRunner.query(`DROP TABLE "payment"`);
        await queryRunner.query(`DROP TABLE "car"`);
        await queryRunner.query(`DROP TABLE "location"`);
        await queryRunner.query(`DROP TABLE "maintenance"`);
        await queryRunner.query(`DROP TABLE "reservation"`);
        await queryRunner.query(`DROP TABLE "insurance"`);
    }

}
