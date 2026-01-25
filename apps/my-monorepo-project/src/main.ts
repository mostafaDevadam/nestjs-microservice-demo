import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = process.env.PORT ?? configService.get('PORT');
  app.setGlobalPrefix('api');
  await app.listen(port!!);
  console.log('API Gateway is listening on ', port!!);
}
bootstrap();
