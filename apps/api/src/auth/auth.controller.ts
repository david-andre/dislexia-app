import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {

    constructor(
        private readonly authService: AuthService
    ) { }

    @Get()
    getAllUsers() {
        return this.authService.getUsers();
    }

    @Get(':id')
    getUserById(@Param('id', ParseIntPipe) id: number) {
        return this.authService.getUserById(id);
    }

    @Post()
    createUser(@Body() users: any) {
        return users;
    }

    @Patch(':id')
    updateUser(@Body() users: any) {
        return users;
    }
}
