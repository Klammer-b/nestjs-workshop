import { Module } from '@nestjs/common';
import { AdvancedDecoratorService } from './advanced-decorator.service';
import { AdvancedDecoratorController } from './advanced-decorator.controller';
import { LoggerModule } from 'src/logger/logger.module';

@Module({
  controllers: [AdvancedDecoratorController],
  providers: [AdvancedDecoratorService],
  imports: [LoggerModule],
})
export class AdvancedDecoratorModule {}
