import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class SecondService {
  constructor(private eventEmitter: EventEmitter2) {}

  emitSecondBusinessEvent(payload) {
    this.eventEmitter.emit('second-business-event', payload);
  }
}
