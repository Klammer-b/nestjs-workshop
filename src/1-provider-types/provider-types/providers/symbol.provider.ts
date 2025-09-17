import { Injectable } from '@nestjs/common';
import { LoggerService } from 'src/logger/logger.service';

@Injectable()
export class SymbolProvider {
  constructor(private readonly logger: LoggerService) {}

  handle() {
    const message = 'Symbol provider';
    this.logger.log(message);
    return message;
  }
}
