import { Body, Controller, Post } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Controller()
export class AppController {
  constructor(private eventEmitter: EventEmitter2) {}

  @Post('emit')
  emit(@Body() body: { event: string; payload: unknown }) {
    this.eventEmitter.emit(body.event, body.payload);
    return { success: true };
  }
}
