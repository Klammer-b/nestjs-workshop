import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class FirstService {
  private readonly logger = new Logger(FirstService.name);

  constructor() {}

  handleSecondBusinessEvent(payload) {
    this.logger.log('Second business event received', payload);
  }
}
