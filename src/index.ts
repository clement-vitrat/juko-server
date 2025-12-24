import express from 'express';
import http from 'http';
import { Server, Socket } from 'socket.io';
import { RoomManager } from './managers/RoomManager';
import { GameHandler } from './managers/GameHandler';
import { Player } from './types/types';

const app = express();
const server = http.createServer(app);

// Configuration de Socket.io
const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

const roomManager = new RoomManager();
const gameHandler = new GameHandler();

io.on('connection', (socket: Socket) => {
    console.log('Un joueur connecté :', socket.id);

    // ==========================================
    // GESTION DE SALLE (LOBBY)
    // ==========================================

    // Événement : CRÉER UNE SALLE
    socket.on('create_room', (userData: any, callback) => {
        const player: Player = {
            socketId: socket.id,
            id: userData.id,
            pseudo: userData.pseudo,
            avatar: userData.avatar,
            isHost: true,
            score: 0
        };

        const room = roomManager.createRoom(player);

        // IMPORTANT : Rejoindre le canal Socket.io correspondant à l'ID de la room
        socket.join(room.id);

        console.log(`Salle créée : ${room.id} par ${player.pseudo}`);
        callback({ success: true, roomId: room.id, room: room });
    });

    // Événement : REJOINDRE UNE SALLE
    socket.on('join_room', ({ roomId, userData }, callback) => {
        if (!roomId) {
            callback({ success: false, error: "ID de salle manquant" });
            return;
        }

        const cleanRoomId = roomId.toUpperCase();

        const player: Player = {
            socketId: socket.id,
            id: userData.id,
            pseudo: userData.pseudo,
            avatar: userData.avatar,
            isHost: false,
            score: 0
        };

        const room = roomManager.joinRoom(cleanRoomId, player);

        if (room) {
            socket.join(cleanRoomId);
            console.log(`${player.pseudo} a rejoint la salle ${cleanRoomId}`);

            // 1. Prévenir tout le monde (mise à jour liste joueurs)
            io.to(cleanRoomId).emit('room_updated', room);

            // 2. Répondre au client actuel
            callback({ success: true, room: room });
        } else {
            callback({ success: false, error: "Salle introuvable ou partie en cours" });
        }
    });

    // SORTIR DE LA SALLE
    socket.on('leave_room', ({ roomId }) => {
        console.log(`Un joueur quitte la salle ${roomId}`);
        const roomIdLeft = roomManager.removePlayer(socket.id);
        
        if (roomIdLeft) {
            const room = roomManager.getRoom(roomIdLeft);
            if (room) {
                io.to(roomIdLeft).emit('room_updated', room);
            }
        }
    });

    // DÉCONNEXION
    socket.on('disconnect', () => {
        console.log('Joueur déconnecté :', socket.id);
        const roomId = roomManager.removePlayer(socket.id);

        if (roomId) {
            const room = roomManager.getRoom(roomId);
            if (room) {
                io.to(roomId).emit('room_updated', room);
            }
        }
    });

    // ==========================================
    // GESTION DU JEU (GLOBAL)
    // ==========================================

    // LANCER LE JEU
    socket.on('start_game', ({ roomId, gameType, config }) => {
        const room = roomManager.getRoom(roomId);
        
        if (room && room.players[0].socketId === socket.id) {
            console.log(`Lancement du jeu ${gameType} dans ${roomId}`);
            const safeConfig = config || { rounds: 5, category: 'party' };
            const type = gameType || 'most_likely';
            
            gameHandler.startGame(io, room, type, safeConfig);
        }
    });

    // FORCER LA QUESTION SUIVANTE (Host)
    socket.on('next_question', ({ roomId }) => {
        const room = roomManager.getRoom(roomId);
        const player = room?.players.find(p => p.socketId === socket.id);

        if (room && player?.isHost) {
            console.log(`Next Question forcé dans ${roomId} - Mode: ${room.gameType}`);
            
            // 1. IMPORTANT : Forcer le nettoyage du Canvas chez tous les clients
            if (room.gameType === 'pictionary') {
                io.to(roomId).emit('clear_canvas');
            }

            // 2. Exécuter la logique serveur (nouveau mot, timer, etc.)
            gameHandler.nextRound(io, room);

            // 3. IMPORTANT : Forcer la mise à jour de la room (Tour X/Y)
            // Cela assure que le compteur de tours change même si le GameHandler n'émet pas
            io.to(roomId).emit('room_updated', room);
        }
    });

    // FORCER L'ARRÊT DE LA PARTIE (Host)
    socket.on('force_end_game', ({ roomId }) => {
        const room = roomManager.getRoom(roomId);
        if (room && room.players.find(p => p.socketId === socket.id)?.isHost) {
            gameHandler.forceEndGame(io, room);
        }
    });

    // RETOUR LOBBY (Fin de partie)
    socket.on('back_to_lobby', ({ roomId }) => {
        const room = roomManager.getRoom(roomId);
        if (room) {
            gameHandler.backToLobby(io, room);
            // On renvoie l'état pour être sûr que tout le monde voit le lobby
            io.to(roomId).emit('room_updated', room);
        }
    });

    // ==========================================
    // JEU : PICTIONARY
    // ==========================================

    // DESSIN (Relayer les traits)
    socket.on('draw_action', (data) => {
        // data contient : { roomId, type: 'path', x, y, color, size, ... }
        const room = roomManager.getRoom(data.roomId);
        if (room) {
            // On envoie à tout le monde SAUF à l'expéditeur (pour éviter latence/doublon chez le dessinateur)
            socket.to(data.roomId).emit('draw_update', data);
            
            // On sauvegarde l'état côté serveur si besoin (optionnel selon ton GameHandler)
            gameHandler.handleDrawAction(io, room, data); 
        }
    });

    // NETTOYAGE MANUEL (Si le dessinateur clique sur poubelle)
    socket.on('manual_clear_canvas', ({ roomId }) => {
        const room = roomManager.getRoom(roomId);
        if (room) {
            io.to(roomId).emit('clear_canvas');
        }
    });

    // TENTATIVE DE RÉPONSE
    socket.on('guess_word', ({ roomId, text }) => {
        const room = roomManager.getRoom(roomId);
        if (room) {
            const player = room.players.find(p => p.socketId === socket.id);
            if (player) {
                gameHandler.handlePictionaryGuess(io, room, player.id, text);
            }
        }
    });

    // FORCER UN GAGNANT (Host)
    socket.on('pictionary_manual_win', ({ roomId, winnerId }) => {
        const room = roomManager.getRoom(roomId);
        if (room) {
            gameHandler.handlePictionaryManualWin(io, room, winnerId);
        }
    });

    // ==========================================
    // AUTRES JEUX (VOTES & INPUTS)
    // ==========================================

    // ENVOI DE RÉPONSE TEXTE (Phraseur / Meme / etc.)
    socket.on('submit_answer', (data) => {
        if (data && data.roomId && data.text) {
            const room = roomManager.getRoom(data.roomId);
            if (room) {
                const player = room.players.find(p => p.socketId === socket.id);
                if (player) {
                    gameHandler.handleInput(io, room, player.id, data.text);
                }
            }
        }
    });

    // VOTE GÉNÉRIQUE
    socket.on('vote', ({ roomId, value }) => {
        const room = roomManager.getRoom(roomId);
        if (room && room.status === 'playing') {
            const player = room.players.find(p => p.socketId === socket.id);
            if (player) {
                gameHandler.handleVote(io, room, player.id, value);
            }
        }
    });

    // CITE 3
    socket.on('cite3_start_timer', ({ roomId }) => {
        const room = roomManager.getRoom(roomId);
        if (room) gameHandler.handleCite3Start(io, room);
    });

    socket.on('cite3_vote', ({ roomId, vote }) => {
        const room = roomManager.getRoom(roomId);
        if (room) {
            const player = room.players.find(p => p.socketId === socket.id);
            if (player) {
                gameHandler.handleCite3Vote(io, room, player.id, vote);
            }
        }
    });

    // TIC TAC BOOM (JEU DE LA BOMBE)
    socket.on('tick_tock_word', ({ roomId, word }) => {
        const room = roomManager.getRoom(roomId);
        if (room && room.status === 'playing') {
            const player = room.players.find(p => p.socketId === socket.id);
            if (player) {
                // On passe la main au GameHandler qui gère la validation et le timer
                gameHandler.handleTickTockInput(io, room, player.id, word);
            }
        }
    });

    // LE PLUS PROCHE
    socket.on('closest_guess', ({ roomId, guess }) => {
        const room = roomManager.getRoom(roomId);
        if (room && room.status === 'playing') {
            const player = room.players.find(p => p.socketId === socket.id);
            if (player) {
                gameHandler.handleClosestGuess(io, room, player.id, guess);
            }
        }
    });

    // CRYPTÉ
    socket.on('crypte_reveal', ({ roomId }) => {
        const room = roomManager.getRoom(roomId);
        if (room && room.status === 'playing') {
            gameHandler.handleRevealCrypteAnswer(io, room);
        }
    });

    socket.on('crypte_vote', ({ roomId, success }) => {
        const room = roomManager.getRoom(roomId);
        if (room && room.status === 'playing') {
            const player = room.players.find(p => p.socketId === socket.id);
            if (player) {
                gameHandler.handleCrypteVote(io, room, player.id, success);
            }
        }
    });

    // CHAT
    socket.on('send_chat_message', ({ roomId, message }) => {
        const room = roomManager.getRoom(roomId);
        if (room) {
            const player = room.players.find(p => p.socketId === socket.id);
            if (player) {
                io.to(roomId).emit('chat_message', { 
                    sender: player.pseudo, 
                    avatar: player.avatar, 
                    text: message,
                    timestamp: Date.now() 
                });
            }
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Serveur Juko prêt sur le port ${PORT}`);
});