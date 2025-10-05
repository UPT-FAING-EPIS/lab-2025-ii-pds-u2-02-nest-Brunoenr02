import { Injectable } from '@nestjs/common';

/**
 * Simple application service used by the example Nest application.
 */
@Injectable()
export class AppService {
  /**
   * Returns a sample greeting string.
   */
  getHello(): string {
    return 'Hello World!';
  }
}
