import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as Joi from 'joi'; // Optional: For validation
const config = new ConfigService()

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: Joi.object({
        PORT: Joi.number().default(7000),
        HOST: Joi.string().default('localhost'),
        ORDER_SERVICE_PORT: Joi.number().default(7001),
        PAYMENT_SERVICE_PORT: Joi.number().default(7002),
        SHIPPING_SERVICE_PORT: Joi.number().default(7003),
      }),
      validationOptions: {
        abortEarly: true, // Stop on first error
      },
      

    }),
    ClientsModule.register([
      {
        name: 'ORDER_SERVICE',
        transport: Transport.TCP,
        options: { host: config.get("HOST"), port: config.get("ORDER_SERVICE_PORT") },
      },
      {
        name: 'PAYMENT_SERVICE',
        transport: Transport.TCP,
        options: { host: config.get("HOST"), port: config.get("PAYMENT_SERVICE_PORT") },
      },
      {
        name: 'SHIPPING_SERVICE',
        transport: Transport.TCP,
        options: { host: config.get("HOST"), port: config.get("SHIPPING_SERVICE_PORT") },
      },
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
