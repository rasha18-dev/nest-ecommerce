import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { User } from './users.entity';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,

    private jwtService: JwtService,
  ) {}

  // ✅ REGISTER
  async register(data: any) {

    const exist = await this.userRepo.findOne({
      where: { email: data.email },
    });

    if (exist) {
      return {
        message: "User already exists",
      };
    }

    const hash = await bcrypt.hash(
      data.password,
      10
    );

    data.password = hash;

    const user =
      await this.userRepo.save(data);

    const { password, ...rest } = user;

    return rest;
  }



  // ✅ LOGIN
  async login(
    email: string,
    password: string
  ) {

    const user =
      await this.userRepo.findOne({
        where: { email },
      });

    if (!user) {
      return {
        message: "User not found",
      };
    }

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!match) {
      return {
        message: "Invalid password",
      };
    }

    const payload = {
      id: user.id,
      email: user.email,
    };

    const token =
      this.jwtService.sign(payload);

    const { password: _, ...rest } = user;

    return {
      user: rest,
      token,
    };
  }

}