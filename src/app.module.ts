import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProviderTypesModule } from './1-provider-types/provider-types/provider-types.module';
import { ListenerModule } from './2-service-locator/listener/listener.module';
import { SuccessListener } from './2-service-locator/listener/listeners/success.listener';
import { WarningListener } from './2-service-locator/listener/listeners/warning.listener';
import { Warning2Listener } from './2-service-locator/listener/listeners/warning2.listener';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    ProviderTypesModule,
    ListenerModule.register({
      listeners: [
        { event: 'success', listener: SuccessListener },
        { event: 'warning', listener: WarningListener },
        { event: 'warning', listener: Warning2Listener },
      ],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
