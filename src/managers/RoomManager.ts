// server/managers/RoomManager.ts

import { Room, Player } from '../types/types';

export class RoomManager {
    private rooms: Map<string, Room> = new Map();

    constructor() {}

    // Génère un code à 4 lettres majuscules
    private generateRoomId(): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';
        for (let i = 0; i < 4; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        // Vérifie que l'ID n'existe pas déjà
        return this.rooms.has(result) ? this.generateRoomId() : result;
    }

    public createRoom(player: Player): Room {
        const roomId = this.generateRoomId();

        const newRoom: Room = {
            id: roomId,
            players: [player],
            status: 'lobby',
            gameType: null, // Pas de jeu choisi au début
            gameConfig: {
                category: 'party',
                rounds: 10
            },
            gameState: {
                currentRound: 0,
                maxRounds: 10,
                votes: {},
                currentQuestion: null,
                timer: null,
                usedQuestions: []
            }
        };

        this.rooms.set(roomId, newRoom);
        return newRoom;
    }

    public joinRoom(roomId: string, player: Player): Room | null {
        const room = this.rooms.get(roomId);
        
        // On ne peut rejoindre que si la salle est en mode "lobby"
        if (room && room.status === 'lobby') {
            // Vérifie si le joueur est déjà dedans (reconnexion)
            const existingPlayerIndex = room.players.findIndex(p => p.id === player.id);
            if (existingPlayerIndex !== -1) {
                // On met à jour le socketId du joueur existant
                room.players[existingPlayerIndex].socketId = player.socketId;
                // On met à jour l'avatar si changé
                room.players[existingPlayerIndex].avatar = player.avatar;
            } else {
                // Sinon on ajoute le nouveau
                room.players.push(player);
            }
            return room;
        }
        return null;
    }

    public getRoom(roomId: string): Room | undefined {
        return this.rooms.get(roomId);
    }

    public removePlayer(socketId: string): string | null {
        for (const [roomId, room] of this.rooms.entries()) {
            const index = room.players.findIndex(p => p.socketId === socketId);
            if (index !== -1) {
                room.players.splice(index, 1);
                
                // Si la salle est vide, on la supprime
                if (room.players.length === 0) {
                    this.rooms.delete(roomId);
                } else {
                    // Si l'hôte part, on désigne le suivant comme hôte
                    if (!room.players.some(p => p.isHost)) {
                        room.players[0].isHost = true;
                    }
                }
                return roomId;
            }
        }
        return null;
    }
}