import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

  constructor(
    private usersService: UsersService
  ) {}

  // ✅ REGISTER
  @Post('register')
  async register(@Body() body: any) {

    const user =
      await this.usersService.register(body);

    if (!user) {
      return {
        message: "Email already exists",
      };
    }

    return {
      message: "Register success",
      user,
    };
  }


  // ✅ LOGIN
  @Post('login')
  async login(@Body() body: any) {

    const data =
      await this.usersService.login(
        body.email,
        body.password
      );

    if (!data) {
      return {
        message: "Invalid email or password",
      };
    }

    return data;
  }

} // ✅ THIS WAS MISSING