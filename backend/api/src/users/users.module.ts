import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity';
import { AuthModule } from '../auth/auth.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    AuthModule, // ✅ add here
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}