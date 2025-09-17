import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { FirstService } from '../first/first.service';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class SecondService {
  constructor(
    // @Inject(forwardRef(() => FirstService))
    // private firstService: FirstService,
    private eventEmitter: EventEmitter2,
  ) {}
}
