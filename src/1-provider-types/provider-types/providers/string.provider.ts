import { Injectable } from '@nestjs/common';
import { LoggerService } from 'src/logger/logger.service';

@Injectable()
export class StringProvider {
  constructor(private readonly logger: LoggerService) {}

  handle() {
    const message = 'String provider';
    this.logger.log(message);
    return message;
  }
}
