import { Inject, Injectable } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { LISTENER_MODULE_OPTIONS } from './constants';
import { type ListenerModuleOptions } from './types';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class ListenerService {
  @Inject(LISTENER_MODULE_OPTIONS)
  private readonly moduleOptions: ListenerModuleOptions;

  constructor(
    private moduleRef: ModuleRef,
    private eventEmitter: EventEmitter2,
  ) {}

  onModuleInit() {
    this.moduleOptions.listeners.forEach(({ event, listener }) => {
      const listenerProvider = this.moduleRef.get(listener, { strict: false });
      this.eventEmitter.on(
        event,
        listenerProvider.handle.bind(listenerProvider),
      );
    });
  }
}
