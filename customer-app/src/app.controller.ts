import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

/**
 * Controlador HTTP mínimo para la aplicación customer-app.
 */
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * GET / - Devuelve un saludo desde el servicio de la aplicación.
   */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
