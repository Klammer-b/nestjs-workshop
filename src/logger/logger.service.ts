import { Injectable } from '@nestjs/common';
import { LoggerService as LoggerServiceInterface } from '@nestjs/common';

@Injectable()
export class LoggerService implements LoggerServiceInterface {
  log(message: string) {
    console.log(message);
  }

  error(message: string) {
    console.error(message);
  }

  warn(message: string) {
    console.warn(message);
  }
}
