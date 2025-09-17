import { Module } from '@nestjs/common';
import { ClassProvider } from './providers/class.provider';
import { STRING_PROVIDER_TOKEN, SYMBOL_PROVIDER_TOKEN } from '../constants';
import { StringProvider } from './providers/string.provider';
import { SymbolProvider } from './providers/symbol.provider';
import { ProviderTypesController } from './provider-types.controller';
import { ProviderTypesService } from './provider-types.service';
import { LoggerModule } from 'src/logger/logger.module';
import { LoggerService } from 'src/logger/logger.service';

@Module({
  controllers: [ProviderTypesController],
  imports: [LoggerModule],
  providers: [
    ProviderTypesService,
    ClassProvider,
    {
      provide: STRING_PROVIDER_TOKEN,
      useClass: StringProvider,
    },
    {
      provide: SYMBOL_PROVIDER_TOKEN,
      useFactory: (logger: LoggerService) => {
        return new SymbolProvider(logger);
      },
      inject: [LoggerService],
    },
    // {
    //   provide: SYMBOL_PROVIDER_TOKEN,
    //   useValue: new SymbolProvider(new Logger()),
    // },
  ],
  exports: [],
})
export class ProviderTypesModule {}
