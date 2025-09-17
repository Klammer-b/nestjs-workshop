import { Injectable } from '@nestjs/common';
import { AbstractListener } from './abstract.listener';

@Injectable()
export class SuccessListener extends AbstractListener {
  handle(payload: unknown): void {
    console.log('Success', payload);
  }
}
