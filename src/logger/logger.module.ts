// src/common/logger/logger.module.ts
import { Module, Global } from '@nestjs/common';
import { MyLogger } from './logger.service';

@Global()  // Makes logger available across entire app
@Module({
  providers: [MyLogger],
  exports: [MyLogger],
})
export class LoggerModule {}