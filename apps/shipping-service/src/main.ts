import { NestFactory } from '@nestjs/core';
import { ShippingServiceModule } from './shipping-service.module';
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  let app = await NestFactory.createMicroservice(ShippingServiceModule)
  const config = app.get(ConfigService)
  app = await NestFactory.createMicroservice(ShippingServiceModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.HOST ?? config.get("HOST"),
      port: process.env.SHIPPING_SERVICE_PORT ?? config.get("SHIPPING_SERVICE_PORT"),
    },
  });
  await app.listen();
}
bootstrap();
