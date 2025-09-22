import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { FirstService } from './first.service';

@Injectable()
export class FirstListener {
  constructor(private firstService: FirstService) {}

  @OnEvent('second-business-event')
  handle(payload: unknown) {
    this.firstService.handleSecondBusinessEvent(payload);
  }
}
