import { Module } from '@nestjs/common';
import { FirstService } from './first.service';
import { FirstListener } from './first.listener';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  imports: [EventEmitterModule],
  providers: [FirstService, FirstListener],
  exports: [FirstService],
})
export class FirstModule {}
