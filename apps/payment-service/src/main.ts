import { NestFactory } from '@nestjs/core';
import { PaymentServiceModule } from './payment-service.module';
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  let app = await NestFactory.createMicroservice(PaymentServiceModule)
  const config = app.get(ConfigService)
  app = await NestFactory.createMicroservice(PaymentServiceModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.HOST ?? config.get("HOST"),
      port: process.env.PAYMENT_SERVICE_PORT ?? config.get("PAYMENT_SERVICE_PORT"),
    },
  });
  await app.listen();
}
bootstrap();
