import { Module } from '@nestjs/common';
import { LISTENER_MODULE_OPTIONS } from './constants';
import { ListenerModuleOptions } from './types';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ListenerService } from './listener.service';

@Module({})
export class ListenerModule {
  static register(options: ListenerModuleOptions) {
    const optionProviders = options.listeners
      .filter(({ isExternal }) => !isExternal)
      .map(({ listener }) => listener);

    return {
      module: ListenerModule,
      imports: [EventEmitterModule],
      providers: [
        ListenerService,
        {
          provide: LISTENER_MODULE_OPTIONS,
          useValue: options,
        },
        ...optionProviders,
      ],
      exports: [],
    };
  }
}
