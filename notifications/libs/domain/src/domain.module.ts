import { Module } from '@nestjs/common';
import { DomainService } from './domain.service';

/**
 * Domain module that exposes domain-level providers for the notifications library.
 */
@Module({
  providers: [DomainService],
  exports: [DomainService],
})
export class DomainModule {}
