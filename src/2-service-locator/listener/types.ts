import { AbstractListener } from './listeners/abstract.listener';
import { Type } from '@nestjs/common';

export interface ListenerModuleOptions {
  listeners: Array<{
    event: string;
    listener: Type<AbstractListener>;
    isExternal?: boolean;
  }>;
}
