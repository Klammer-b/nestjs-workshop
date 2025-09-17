import { Module } from '@nestjs/common';
import { SecondService } from './second.service';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { SecondController } from './second.controller';

@Module({
  controllers: [SecondController],
  imports: [EventEmitterModule],
  providers: [SecondService],
  exports: [SecondService],
})
export class SecondModule {}
