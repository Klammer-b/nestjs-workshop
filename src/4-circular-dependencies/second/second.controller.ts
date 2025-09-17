import { Body, Controller, Post } from '@nestjs/common';
import { SecondService } from './second.service';

@Controller('circular-dependencies')
export class SecondController {
  constructor(private secondService: SecondService) {}

  @Post('emit')
  emitSecondBusinessEvent(@Body() payload: unknown) {
    this.secondService.emitSecondBusinessEvent(payload);
    return { success: true };
  }
}
