import { Controller, Get } from '@nestjs/common';
import { Unprotected } from 'nest-keycloak-connect';

@Controller('health')
export class HealthController {
  @Get()
  @Unprotected()
  getHealth() {
    return {
      status: 'ok',
      app: 'backend-labs-5',
      auth: 'Keycloak',
    };
  }
}
