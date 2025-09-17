import { Injectable } from '@nestjs/common';
import { AbstractListener } from './abstract.listener';

@Injectable()
export class WarningListener extends AbstractListener {
  handle(payload: unknown): void {
    console.log('Warning', payload);
  }
}
