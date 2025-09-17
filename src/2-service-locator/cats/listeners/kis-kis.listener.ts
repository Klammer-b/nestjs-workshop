import { Injectable } from '@nestjs/common';
import { AbstractListener } from 'src/2-service-locator/listener/listeners/abstract.listener';
import { LoggerService } from 'src/logger/logger.service';

@Injectable()
export class KisKisListener extends AbstractListener {
  constructor(private readonly logger: LoggerService) {
    super();
  }
  handle(payload: unknown): void {
    this.logger.log(`KisKis: ${JSON.stringify(payload)}`);
  }
}
