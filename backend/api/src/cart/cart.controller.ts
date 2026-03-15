import {
  Controller,
  Post,
  Body,
  Get,
  Delete,
  Param,
} from '@nestjs/common';

import { CartService } from './cart.service';

@Controller('cart')
export class CartController {

  constructor(
    private cartService: CartService
  ) {}

  @Post()
  add(@Body() body: any) {
    return this.cartService.add(body);
  }

  @Get()
  getAll() {
    return this.cartService.findAll();
  }

  // ✅ ADD THIS
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.cartService.remove(id);
  }

}