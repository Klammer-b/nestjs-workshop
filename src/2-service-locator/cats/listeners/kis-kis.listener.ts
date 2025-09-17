import { Injectable } from '@nestjs/common';
import { LoggerService } from 'draft/src/0-common/logger/logger.service';
import { AbstractListener } from 'draft/src/2-service-locator/listener/listeners/abstract.listener';

@Injectable()
export class KisKisListener extends AbstractListener {
  constructor(private readonly logger: LoggerService) {
    super();
  }
  handle(payload: unknown): void {
    this.logger.log(`KisKis: ${JSON.stringify(payload)}`);
  }
}
