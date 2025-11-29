import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import * as jwksRsa from 'jwks-rsa';

@Injectable()
export class KeycloakJwtStrategy extends PassportStrategy(
  Strategy,
  'keycloak-jwt',
) {
  constructor() {
    const keycloakUrl = process.env.KEYCLOAK_URL!;
    const realm = process.env.KEYCLOAK_REALM!;
    const issuer = `${keycloakUrl}/realms/${realm}`;

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      issuer,
      algorithms: ['RS256'],
      secretOrKeyProvider: jwksRsa.passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 10,
        jwksUri: `${issuer}/protocol/openid-connect/certs`,
      }),
    });
  }

  validate(payload: any) {
    const clientId = process.env.KEYCLOAK_CLIENT_ID!;
    const realmRoles = payload?.realm_access?.roles ?? [];
    const clientRoles = payload?.resource_access?.[clientId]?.roles ?? [];

    return {
      sub: payload.sub,
      username: payload.preferred_username,
      email: payload.email,
      roles: Array.from(new Set([...realmRoles, ...clientRoles])),
      raw: payload,
    };
  }
}
