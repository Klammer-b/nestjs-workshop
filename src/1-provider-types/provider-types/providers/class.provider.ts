import { Injectable } from '@nestjs/common';
import { LoggerService } from 'src/logger/logger.service';

@Injectable()
export class ClassProvider {
  constructor(private readonly logger: LoggerService) {}

  handle() {
    const message = 'Class provider';
    this.logger.log(message);
    return message;
  }
}
