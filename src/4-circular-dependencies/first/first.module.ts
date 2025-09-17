import { forwardRef, Module } from '@nestjs/common';
import { SecondModule } from '../second/second.module';
import { FirstService } from './first.service';
import { FirstListener } from './firts.listener';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  imports: [forwardRef(() => SecondModule), EventEmitterModule],
  providers: [FirstService, FirstListener],
  exports: [FirstService],
})
export class FirstModule {}
