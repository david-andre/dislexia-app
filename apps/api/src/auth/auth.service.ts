import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class AuthService {
    private users = [
        { id: 1, name: 'user1' },
        { id: 2, name: 'user2' },
        { id: 3, name: 'user3' }
    ];

    getUsers() {
        return this.users;
    }

    getUserById(id: number) {
        const user = this.users.find(user => user.id === id);

        if (!user) throw new NotFoundException(`User with id ${id} not found`);

        return user;
    }
}
