/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'error', 'warn', 'debug', 'verbose'],
  });
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // CORS más permisivo para desarrollo
  app.enableCors({
    origin: true, // Acepta cualquier origen en desarrollo
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
    allowedHeaders: 'Content-Type,Authorization,Accept',
    exposedHeaders: 'Authorization',
  });
  
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  
  console.log('===========================================');
  console.log('✅ Backend iniciado con autenticación Keycloak');
  console.log(`🚀 Servidor corriendo en: http://localhost:${port}`);
  console.log(`🔒 Keycloak URL: ${process.env.KEYCLOAK_URL}`);
  console.log(`🔒 Keycloak Realm: ${process.env.KEYCLOAK_REALM}`);
  console.log(`🔒 Client ID: ${process.env.KEYCLOAK_CLIENT_ID}`);
  console.log('===========================================');
}
bootstrap();
