// src/common/logger/logger.service.ts
import { Injectable, LoggerService } from '@nestjs/common';

@Injectable()
export class MyLogger implements LoggerService {
  
  log(message: string, context?: string) {
    console.log(`[${context}] ${new Date().toISOString()} - INFO: ${message}`);
  }

  error(message: string, trace?: string, context?: string) {
    console.error(`[${context}] ${new Date().toISOString()} - ERROR: ${message}`, trace);
  }

  warn(message: string, context?: string) {
    console.warn(`[${context}] ${new Date().toISOString()} - WARN: ${message}`);
  }

  debug(message: string, context?: string) {
    console.debug(`[${context}] ${new Date().toISOString()} - DEBUG: ${message}`);
  }

  verbose(message: string, context?: string) {
    console.log(`[${context}] ${new Date().toISOString()} - VERBOSE: ${message}`);
  }
}