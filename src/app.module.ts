import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProviderTypesModule } from './1-provider-types/provider-types/provider-types.module';

@Module({
  imports: [ProviderTypesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
