import { NestFactory } from '@nestjs/core';
import { ShippingServiceModule } from './shipping-service.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
   const app = await NestFactory.createMicroservice(ShippingServiceModule, {
      transport: Transport.TCP,
      options: {
        host: 'localhost',
        port: 7003,
      },
    });
  await app.listen();
}
bootstrap();
