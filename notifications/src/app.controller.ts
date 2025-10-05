import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

/**
 * Minimal HTTP controller exposing a single GET endpoint for the example app.
 */
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * GET / - returns a greeting string from the AppService.
   */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
