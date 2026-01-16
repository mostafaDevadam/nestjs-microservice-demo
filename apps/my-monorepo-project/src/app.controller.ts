import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService,
    @Inject('ORDER_SERVICE') private readonly orderClient: ClientProxy,
    @Inject('PAYMENT_SERVICE') private readonly paymentClient: ClientProxy,
    @Inject('SHIPPING_SERVICE') private readonly shippingClient: ClientProxy,


  ) { }

  @Get()
  getHello() {
    return this.appService.getHello();
  }

  @Post()
  async createOrder(@Body() data: { id: string, amount: number }) {

    const orderResult = await this.orderClient.send('create-order', data)
      .toPromise();

    if (!orderResult.status) {
      throw new Error('Order creation failed');
    }

    const paymentData = {orderId: data.id, amount: data.amount}
    const paymentResult = await this.paymentClient.send('process-payment', paymentData)
      .toPromise();

    if (!paymentResult.status) {
      throw new Error('Payment failed');
    }

    const shippingData = {orderId: data.id, address: '123 Main St'}
    const shippingResult = await this.shippingClient.send('ship-order', shippingData)
      .toPromise();

    if (!shippingResult.status) {
      throw new Error('Shipping failed');
    }

    return {
      ...orderResult,
      ...paymentResult,
      ...shippingResult,
    }
  }

}
