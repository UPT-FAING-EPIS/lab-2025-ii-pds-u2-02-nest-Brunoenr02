import { Module } from '@nestjs/common';
import { DomainService } from './domain.service';

/**
 * Módulo que exporta los providers del dominio para ser consumidos por la aplicación.
 */
@Module({
  providers: [DomainService],
  exports: [DomainService],
})
export class DomainModule {}
