import { Module } from '@nestjs/common';
import { AdvancedDecoratorService } from './advanced-decorator.service';
import { LoggerModule } from 'draft/src/0-common/logger/logger.module';
import { AdvancedDecoratorController } from './advanced-decorator.controller';

@Module({
  controllers: [AdvancedDecoratorController],
  providers: [AdvancedDecoratorService],
  imports: [LoggerModule],
})
export class AdvancedDecoratorModule {}
