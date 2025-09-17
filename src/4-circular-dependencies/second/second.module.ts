import { Module } from '@nestjs/common';
import { FirstModule } from '../first/first.module';
import { SecondService } from './second.service';
import { forwardRef } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { SecondController } from './second.controller';

@Module({
  controllers: [SecondController],
  imports: [forwardRef(() => FirstModule), EventEmitterModule],
  providers: [SecondService],
  exports: [SecondService],
})
export class SecondModule {}
