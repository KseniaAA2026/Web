import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: true,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Products API with Keycloak Authorization')
    .setDescription('NestJS Products API protected by Keycloak roles')
    .setVersion('1.0.0')
    .addServer('http://localhost:3000', 'Local NestJS API')
    .addTag('Categories')
    .addTag('Products')
    .addOAuth2(
      {
        type: 'oauth2',
        description: 'Authorization Code Flow through Keycloak',
        flows: {
          authorizationCode: {
            authorizationUrl:
              'http://localhost:8085/realms/Ksenia/protocol/openid-connect/auth',
            tokenUrl:
              'http://localhost:8085/realms/Ksenia/protocol/openid-connect/token',
            scopes: {
              openid: 'OpenID Connect scope',
              profile: 'User profile information',
              email: 'User email address',
            },
          },
        },
      },
      'authorizationCodeAuth',
    )
    .addOAuth2(
      {
        type: 'oauth2',
        description: 'Client Credentials Flow through Keycloak',
        flows: {
          clientCredentials: {
            tokenUrl:
              'http://localhost:8085/realms/Ksenia/protocol/openid-connect/token',
            scopes: {
              openid: 'OpenID Connect scope',
              profile: 'Client profile information',
              email: 'Client email information',
            },
          },
        },
      },
      'clientCredentialsAuth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: {
      oauth2RedirectUrl: 'http://localhost:3000/docs/oauth2-redirect.html',
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
}

bootstrap();
