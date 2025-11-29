import { Body, Controller, Post, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {
  constructor(private configService: ConfigService) {}

  @Post('login')
  async login(@Body() loginDto: { username: string; password: string }) {
    const { username, password } = loginDto;

    if (!username || !password) {
      throw new HttpException(
        'Username and password are required',
        HttpStatus.BAD_REQUEST,
      );
    }

    const keycloakUrl = this.configService.get('keycloak.url');
    const realm = this.configService.get('keycloak.realm');
    const clientId = this.configService.get('keycloak.clientId');

    try {
      const response = await fetch(
        `${keycloakUrl}/realms/${realm}/protocol/openid-connect/token`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            client_id: clientId,
            username: username,
            password: password,
            grant_type: 'password',
          }),
        },
      );

      if (!response.ok) {
        const error = await response.json();
        throw new HttpException(
          error.error_description || 'Invalid credentials',
          HttpStatus.UNAUTHORIZED,
        );
      }

      const data = await response.json();
      return {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_in: data.expires_in,
        token_type: data.token_type,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Error connecting to Keycloak',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
