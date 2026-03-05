import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { User } from 'src/auth/entities/user.entity';
import { JwtPayload } from 'src/auth/interfaces/jwt-payload.interface';
import { Repository } from 'typeorm';

interface ConnectedClients {
    [id: string]: {
        socket: Socket,
        user: User
    }
}
@Injectable()
export class MessagesWsService {
    constructor(
        @InjectRepository(User)
        private readonly userReposotory: Repository<User>
    ) { }
    private connectedClients: ConnectedClients = {}

    async registerClient(client: Socket, userId: string) {
        const user = await this.userReposotory.findOneBy({ id: userId });
        if (!user) throw new Error('User not Found');
        if (!user.isActive) throw new Error('User not Active');

        this.checkUserConnection(user);

        this.connectedClients[client.id] = {
            socket: client,
            user: user
        }
    }
    removeClient(clientId: string) {
        delete this.connectedClients[clientId];
    }

    getConnectedClients(): string[] {
        console.log(this.connectedClients);
        return Object.keys(this.connectedClients);
    }

    getUserFullName(socketId: string) {
        return this.connectedClients[socketId].user.fullName;
    }

    private checkUserConnection(user: User) {
        for (const clientId of Object.keys(this.connectedClients)) {
            const connectedClient = this.connectedClients[clientId];
            if (connectedClient.user.id === user.id){
                connectedClient.socket.disconnect();
                break;
            }
        }
    }
}
