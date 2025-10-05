import { Injectable } from '@nestjs/common';

/**
 * Servicio principal de la aplicación de ejemplo (customer-app).
 */
@Injectable()
export class AppService {
  /**
   * Devuelve un saludo de ejemplo.
   */
  getHello(): string {
    return 'Hello World!';
  }
}
