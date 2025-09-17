import { Inject, Injectable } from '@nestjs/common';
import { StringProvider } from './providers/string.provider';
import { SYMBOL_PROVIDER_TOKEN, STRING_PROVIDER_TOKEN } from '../constants';
import { SymbolProvider } from './providers/symbol.provider';
import { ClassProvider } from './providers/class.provider';

@Injectable()
export class ProviderTypesService {
  @Inject(SYMBOL_PROVIDER_TOKEN)
  private readonly symbolProvider: SymbolProvider;

  constructor(
    private readonly logger: ClassProvider,
    @Inject(STRING_PROVIDER_TOKEN)
    private readonly stringProvider: StringProvider,
  ) {}

  handle(provider: 'string' | 'symbol' | 'class') {
    const providersMap = {
      string: this.stringProvider,
      symbol: this.symbolProvider,
      class: this.logger,
    };

    return providersMap[provider].handle();
  }
}
