import { Injectable } from '@nestjs/common';
import { Log } from './decorators/log.decorator';

@Injectable()
export class AdvancedDecoratorService {
  @Log()
  getExample() {
    console.log('test from advanced decorator service');
  }

  unsafeLoggerCalling() {
    this['__logger'].log('test from unsafe logger calling');
  }
}
