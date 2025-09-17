import { Injectable } from '@nestjs/common';
import { AbstractListener } from './abstract.listener';

@Injectable()
export class Warning2Listener extends AbstractListener {
  handle(payload: unknown): void {
    console.log('Warning2', payload);
  }
}
