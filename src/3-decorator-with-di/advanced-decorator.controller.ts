import { Controller, Get } from '@nestjs/common';
import { AdvancedDecoratorService } from './advanced-decorator.service';

@Controller()
export class AdvancedDecoratorController {
  constructor(
    private readonly advancedDecoratorService: AdvancedDecoratorService,
  ) {}

  @Get('advanced-decorator')
  getExample() {
    this.advancedDecoratorService.getExample();
  }

  @Get('advanced-decorator-unsafe')
  unsafeLoggerCalling() {
    this.advancedDecoratorService.unsafeLoggerCalling();
  }
}
