import { Controller, Get, Param } from '@nestjs/common';
import { ProviderTypesService } from './provider-types.service';

@Controller()
export class ProviderTypesController {
  constructor(private readonly providerTypesService: ProviderTypesService) {}

  @Get('/provider-types/:provider')
  handle(@Param('provider') provider: 'string' | 'symbol' | 'class') {
    return this.providerTypesService.handle(provider);
  }
}
