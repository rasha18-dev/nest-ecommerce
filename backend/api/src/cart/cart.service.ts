import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cart } from './cart.entity';

@Injectable()
export class CartService {

  constructor(
    @InjectRepository(Cart)
    private cartRepo: Repository<Cart>,
  ) {}

  findAll() {
    return this.cartRepo.find();
  }

  add(data: any) {
    return this.cartRepo.save(data);
  }

  // ✅ ADD THIS
  remove(id: number) {
    return this.cartRepo.delete(id);
  }

}