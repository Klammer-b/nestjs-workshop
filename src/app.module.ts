import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProviderTypesModule } from './1-provider-types/provider-types/provider-types.module';
import { ListenerModule } from './2-service-locator/listener/listener.module';
import { SuccessListener } from './2-service-locator/listener/listeners/success.listener';
import { WarningListener } from './2-service-locator/listener/listeners/warning.listener';
import { Warning2Listener } from './2-service-locator/listener/listeners/warning2.listener';
import { KisKisListener } from './2-service-locator/cats/listeners/kis-kis.listener';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { CatsModule } from './2-service-locator/cats/cats.module';
import { AdvancedDecoratorModule } from './3-decorator-with-di/advanced-decorator.module';
import { SecondModule } from './4-circular-dependencies/second/second.module';
import { FirstModule } from './4-circular-dependencies/first/first.module';

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    ProviderTypesModule,
    CatsModule,
    AdvancedDecoratorModule,
    FirstModule,
    SecondModule,
    ListenerModule.register({
      listeners: [
        { event: 'success', listener: SuccessListener },
        { event: 'warning', listener: WarningListener },
        { event: 'warning', listener: Warning2Listener },
        { event: 'kis-kis', listener: KisKisListener, isExternal: true },
      ],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
