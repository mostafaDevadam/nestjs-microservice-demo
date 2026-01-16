import { Injectable } from '@nestjs/common';

@Injectable()
export class OrderServiceService {
  getHello(): string {
    return 'order: Hello World!';
  }
}
