import { Inject } from '@nestjs/common';
import { LoggerService } from 'draft/src/0-common/logger/logger.service';

export const Log = () => {
  const logInjection = Inject(LoggerService);

  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    const originalMethod = descriptor.value;
    logInjection(target, '__logger');

    descriptor.value = function () {
      this['__logger'].log(`Calling ${propertyKey}`);
      return originalMethod.apply(this, arguments);
    };
  };
};
