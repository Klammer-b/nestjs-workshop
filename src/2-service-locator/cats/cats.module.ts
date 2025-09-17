import { Module } from '@nestjs/common';
import { LoggerModule } from 'draft/src/0-common/logger/logger.module';
import { KisKisListener } from './listeners/kis-kis.listener';

@Module({
  imports: [LoggerModule],
  providers: [KisKisListener],
  exports: [],
})
export class CatsModule {}
