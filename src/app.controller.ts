import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { KeycloakAuthGuard } from './auth/guards/keycloak-auth.guard';
import { CurrentUser } from './auth/decorators/current-user.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return { 
      message: 'Backend funcionando correctamente',
      keycloak: {
        url: process.env.KEYCLOAK_URL,
        realm: process.env.KEYCLOAK_REALM,
        clientId: process.env.KEYCLOAK_CLIENT_ID,
        configured: !!(process.env.KEYCLOAK_URL && process.env.KEYCLOAK_REALM && process.env.KEYCLOAK_CLIENT_ID)
      }
    };
  }

  @Get('protected')
  @UseGuards(KeycloakAuthGuard)
  protectedRoute(@CurrentUser() user: any) {
    return { 
      message: '✅ Autenticación con Keycloak funcionando!',
      user: {
        username: user.username,
        email: user.email,
        roles: user.roles,
        sub: user.sub
      }
    };
  }

  @Get('health')
  healthCheck() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      keycloak: {
        configured: !!(process.env.KEYCLOAK_URL && process.env.KEYCLOAK_REALM)
      }
    };
  }
}
