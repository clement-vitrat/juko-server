import { Server } from 'socket.io';
import { Player, Room } from '../types/types'; 
import { QUESTIONS_MOST_LIKELY, QUESTIONS_NEVER_HAVE_I_EVER } from '../data/questions';
import { UNDERCOVER_WORDS } from '../data/words'; 
import { WOULD_RATHER_DILEMMES } from '../data/would_rather'; 
import { RED_FLAGS_DATA } from '../data/red_flags';
import { PHRASEUR_DATA } from '../data/phraseur'; 
import { PICTIONARY_WORDS } from '../data/pictionary';
import { MEME_DATA } from '../data/memes'; 
import { CITE3_DATA } from '../data/cite3';
import { SYLLABLES_DATA } from '../data/syllables';
import { CLOSEST_DATA } from '../data/closest';
import { CRYPTE_DATA } from '../data/crypte';

export class GameHandler {

    // --- UTILITAIRES DE SÉCURITÉ ---

    private stopTimer(room: Room) {
        if (room.gameState.timer) {
            clearTimeout(room.gameState.timer);
            room.gameState.timer = null;
        }
    }

    private getSafeList(sourceData: any, category: string, fallbackKey: string = 'party'): any[] {
        if (sourceData && sourceData[category] && Array.isArray(sourceData[category]) && sourceData[category].length > 0) {
            return sourceData[category];
        }
        if (sourceData && sourceData[fallbackKey] && Array.isArray(sourceData[fallbackKey]) && sourceData[fallbackKey].length > 0) {
            return sourceData[fallbackKey];
        }
        return ["Données manquantes..."];
    }

    private getUniqueRandom(list: any[], usedList: string[] = []): any {
        if (!list || !Array.isArray(list) || list.length === 0) return "???";
        
        // Si on a fait le tour, on prend au hasard sans vérifier
        if (usedList.length >= list.length) {
             return list[Math.floor(Math.random() * list.length)];
        }

        let item;
        let attempts = 0;
        const maxAttempts = 10; 

        do {
            item = list[Math.floor(Math.random() * list.length)];
            attempts++;
        } while (this.isItemUsed(item, usedList) && attempts < maxAttempts);

        return item;
    }

    private isItemUsed(item: any, usedList: string[]): boolean {
        if (typeof item === 'string') return usedList.includes(item);
        if (item && item.text) return usedList.includes(item.text);
        if (item && item.question) return usedList.includes(item.question);
        return false;
    }

    // --- DÉMARRAGE DU JEU ---
    startGame(io: Server, room: Room, gameType: string, config: any) {
        room.status = 'playing';
        room.gameType = gameType as any;
        
        // Reset des scores
        room.players.forEach(p => p.score = 0);

        room.gameConfig = {
            rounds: config.rounds || 10,
            category: config.category || 'party'
        };
        
        this.stopTimer(room);

        // Reset complet de l'état
        room.gameState = {
            currentRound: 0,
            maxRounds: room.gameConfig.rounds,
            votes: {},
            currentQuestion: null,
            timer: null,
            usedQuestions: [],
            // @ts-ignore
            undercoverData: null,
            // @ts-ignore
            phraseurPhase: null, 
            // @ts-ignore
            pictionaryState: null,
            // @ts-ignore
            memeImage: null,
            // @ts-ignore
            cite3State: null,
            // @ts-ignore
            tickTockState: null,
            // @ts-ignore
            closestState: null,
            // @ts-ignore
            crypteState: null,
            // @ts-ignore
            tempTexts: null,
            // @ts-ignore
            nextDrawerId: null
        };

        console.log(`Démarrage Room ${room.id} - Mode: ${gameType}`);
        
        // Démarrage spécifique
        if (gameType === 'undercover') {
            this.startUndercoverRound(io, room);
        } 
        else if (gameType === 'pictionary') {
            io.to(room.id).emit('room_updated', room);
            this.nextRound(io, room); 
        }
        else if (gameType === 'tick_tock') {
            io.to(room.id).emit('room_updated', room);
            this.startTickTockRound(io, room);
        }
        else if (gameType === 'the_closest') {
            io.to(room.id).emit('room_updated', room);
            this.startClosestRound(io, room);
        }
        else if (gameType === 'crypte') {
            io.to(room.id).emit('room_updated', room);
            this.startCrypteRound(io, room);
        }
        else {
            io.to(room.id).emit('room_updated', room);
            setTimeout(() => this.nextRound(io, room), 1500);
        }
    }

    // ==========================================
    //           GESTION DES TOURS
    // ==========================================
    nextRound(io: Server, room: Room) {
        this.stopTimer(room);

        room.gameState.currentRound++;
        room.gameState.votes = {}; 
        // @ts-ignore
        room.gameState.tempTexts = null;

        const category = room.gameConfig.category || 'party';
        const usedQs = room.gameState.usedQuestions || [];
        
        // --- SÉLECTION DE LA QUESTION ---

        if (room.gameType === 'never_have_i_ever') {
            const list = this.getSafeList(QUESTIONS_NEVER_HAVE_I_EVER, category, 'party');
            const txt = this.getUniqueRandom(list, usedQs);
            room.gameState.usedQuestions.push(txt);
            room.gameState.currentQuestion = { id: `q_${Date.now()}`, type: 'never_have_i_ever', text: txt };
        }
        else if (room.gameType === 'most_likely') {
            const list = this.getSafeList(QUESTIONS_MOST_LIKELY, category, 'party');
            const txt = this.getUniqueRandom(list, usedQs);
            room.gameState.usedQuestions.push(txt);
            room.gameState.currentQuestion = { id: `q_${Date.now()}`, type: 'most_likely', text: txt };
        }
        else if (room.gameType === 'phraseur') {
            const list = this.getSafeList(PHRASEUR_DATA, category, 'party');
            const txt = this.getUniqueRandom(list, usedQs);
            room.gameState.usedQuestions.push(txt);
            // @ts-ignore
            room.gameState.phraseurPhase = 'writing';
            room.gameState.currentQuestion = { id: `q_${Date.now()}`, type: 'phraseur', text: txt };
        }
        else if (room.gameType === 'pictionary') {
            let drawer;
            // @ts-ignore
            if (room.gameState.nextDrawerId) {
                // @ts-ignore
                drawer = room.players.find(p => p.id === room.gameState.nextDrawerId);
                // @ts-ignore
                room.gameState.nextDrawerId = null; 
            }
            if (!drawer) {
                drawer = room.players[Math.floor(Math.random() * room.players.length)];
            }

            // @ts-ignore
            const words = (PICTIONARY_WORDS && PICTIONARY_WORDS.easy) ? PICTIONARY_WORDS.easy : ["Maison", "Chat"];
            const wordToGuess = this.getUniqueRandom(words, usedQs);
            room.gameState.usedQuestions.push(wordToGuess);
            
            // @ts-ignore
            room.gameState.pictionaryState = { drawerId: drawer.id, word: wordToGuess, lines: [] };
            
            room.gameState.currentQuestion = { 
                id: `q_${Date.now()}`, 
                type: 'pictionary', 
                text: `Au tour de ${drawer.pseudo}` 
            };

            io.to(room.id).emit('pictionary_round_start', { drawerId: drawer.id, word: wordToGuess });
        }
        else if (room.gameType === 'cite3') {
            const activePlayer = room.players[Math.floor(Math.random() * room.players.length)];
            const list = this.getSafeList(CITE3_DATA, category, 'party');
            const question = this.getUniqueRandom(list, usedQs);
            room.gameState.usedQuestions.push(question);

            // @ts-ignore
            room.gameState.cite3State = { activePlayerId: activePlayer.id, question: question, status: 'preparing' };
            room.gameState.currentQuestion = { id: `q_${Date.now()}`, type: 'cite3', text: question, activePlayerId: activePlayer.id };
        }
        else if (room.gameType === 'meme_master') {
            const list = Array.isArray(MEME_DATA) ? MEME_DATA : [];
            const image = this.getUniqueRandom(list, usedQs);
            room.gameState.usedQuestions.push(image);

            // @ts-ignore
            room.gameState.phraseurPhase = 'writing'; 
            // @ts-ignore
            room.gameState.memeImage = image;
            room.gameState.currentQuestion = { id: `q_${Date.now()}`, type: 'meme_master', image: image, text: "Légende cette image !" };
        }
        else if (room.gameType === 'red_flags') {
            // @ts-ignore
            let pool = (RED_FLAGS_DATA as any)[category];
            if (!pool) pool = RED_FLAGS_DATA['party'];
            if (!pool) pool = { perks: ["Riche"], flags: ["Relou"] };

            const perk = this.getUniqueRandom(pool.perks || [], []);
            const flag = this.getUniqueRandom(pool.flags || [], []);
            room.gameState.currentQuestion = { id: `q_${Date.now()}`, type: 'red_flags', perk: perk, flag: flag };
        }
        else if (room.gameType === 'would_rather') {
            const list = this.getSafeList(WOULD_RATHER_DILEMMES, category, 'party');

            const previousQs = usedQs.map((u: string) => {
                try { const p = JSON.parse(u); return p.a || p.A || ""; } catch(e) { return ""; }
            });

            const q = this.getUniqueRandom(list, previousQs);
            room.gameState.usedQuestions.push(JSON.stringify(q));

            // Format actuel : { a, b } ; compat ancienne : { A, B }
            const optA = q.a || q.A || "?";
            const optB = q.b || q.B || "?";
            room.gameState.currentQuestion = { id: `q_${Date.now()}`, type: 'would_rather', optionA: optA, optionB: optB };
        }
        else if (room.gameType === 'the_closest') {
            this.startClosestRound(io, room);
            return; 
        }
        else if (room.gameType === 'crypte') {
            this.startCrypteRound(io, room);
            return; 
        }
        else {
            const q = "Question par défaut";
            room.gameState.currentQuestion = { id: `q_${Date.now()}`, type: room.gameType, text: q };
        }

        io.to(room.id).emit('new_round', {
            round: room.gameState.currentRound,
            total: room.gameState.maxRounds,
            question: room.gameState.currentQuestion
        });
    }

    // ==========================================
    //           GESTION DES VOTES (GÉNÉRIQUE)
    // ==========================================
    handleVote(io: Server, room: Room, voterId: string, voteValue: string) {
        
        // Phraseur / Meme Master (Texte libre)
        if (room.gameType === 'phraseur' || room.gameType === 'meme_master') {
            if (!room.gameState.votes) room.gameState.votes = {};
            room.gameState.votes[voterId] = voteValue; 
            io.to(room.id).emit('player_voted', { playerId: voterId });

            if (Object.keys(room.gameState.votes).length >= room.players.length) {
                const scores: Record<string, number> = {};
                Object.values(room.gameState.votes).forEach((targetId: any) => {
                    scores[targetId] = (scores[targetId] || 0) + 1;
                });

                let winnerId: string | null = null;
                let max = -1;
                for (const [pid, count] of Object.entries(scores)) {
                    if (count > max) { max = count; winnerId = pid; }
                }

                const winner = room.players.find(p => p.id === winnerId);
                if (winner) winner.score += 1;

                // @ts-ignore
                const texts = room.gameState.tempTexts || {};

                io.to(room.id).emit('round_results', {
                    winnerId: winnerId,
                    winningText: texts[winnerId as string],
                    allAnswers: texts,
                    votes: scores,
                    // @ts-ignore
                    memeImage: room.gameState.memeImage
                });

                this.stopTimer(room);
            }
            return;
        }

        // Gestion générique
        if (!room.gameState.votes) room.gameState.votes = {};
        room.gameState.votes[voterId] = voteValue;
        io.to(room.id).emit('player_voted', { playerId: voterId });

        if (Object.keys(room.gameState.votes).length >= room.players.length) {
            if (room.gameType === 'undercover') {
                this.endUndercoverRound(io, room);
            } else {
                this.showResults(io, room);
            }
        }
    }

    // ==========================================
    //           AFFICHAGE RESULTATS
    // ==========================================
    showResults(io: Server, room: Room) {
        const votes = room.gameState.votes;
        
        if (room.gameType === 'red_flags') {
            let countDate = 0; let countRun = 0;
            Object.values(votes).forEach((val) => {
                if (val === 'DATE') countDate++;
                if (val === 'RUN') countRun++;
            });
            
            const majority = countDate > countRun ? 'DATE' : (countRun > countDate ? 'RUN' : null);
            if (majority) {
                room.players.forEach(p => { if (votes[p.id] === majority) p.score += 1; });
            }

            const total = countDate + countRun;
            const percentDate = total === 0 ? 0 : Math.round((countDate / total) * 100);
            const percentRun = total === 0 ? 0 : Math.round((countRun / total) * 100);
            const decision = countDate > countRun ? 'DATE' : (countRun > countDate ? 'RUN' : 'EQUALITY');
    
            io.to(room.id).emit('round_results', {
                votes: votes,
                stats: { countDate, countRun, percentDate, percentRun, total, decision }
            });
        }
        else if (room.gameType === 'would_rather') {
            let countA = 0; let countB = 0;
            Object.values(votes).forEach((val) => {
                if (val === 'A') countA++;
                if (val === 'B') countB++;
            });

            const majority = countA > countB ? 'A' : (countB > countA ? 'B' : null);
            if (majority) {
                room.players.forEach(p => { if (votes[p.id] === majority) p.score += 1; });
            }

            const total = countA + countB;
            const percentA = total === 0 ? 0 : Math.round((countA / total) * 100);
            const percentB = total === 0 ? 0 : Math.round((countB / total) * 100);
            const minority = countA < countB ? 'A' : (countB < countA ? 'B' : 'EQUALITY');
    
            io.to(room.id).emit('round_results', {
                votes: votes,
                stats: { countA, countB, percentA, percentB, total, minority }
            });
        } 
        else {
            const results: Record<string, number> = {};
            Object.values(votes).forEach((v: any) => { const val = v as string; results[val] = (results[val] || 0) + 1; });
    
            let winnerId: string | null = null;
            
            if (room.gameType === 'most_likely') {
                let maxVotes = -1;
                for (const [targetId, count] of Object.entries(results)) {
                    if (count > maxVotes) { maxVotes = count; winnerId = targetId; }
                }
                if (winnerId) {
                    const winner = room.players.find(p => p.id === winnerId);
                    if (winner) winner.score += 1;
                }
            }
            
            io.to(room.id).emit('round_results', {
                votes: votes,
                scores: results,
                winnerId: winnerId
            });
        }

        this.stopTimer(room);
    }

    // ==========================================
    //               PICTIONARY
    // ==========================================
    handleDrawAction(io: Server, room: Room, data: any) {
        if (room.gameType !== 'pictionary') return;

        // @ts-ignore
        if (room.gameState.pictionaryState) {
            if (data.type === 'end' && data.line) {
                // @ts-ignore
                room.gameState.pictionaryState.lines.push({
                    points: data.line,
                    color: data.color || '#000000',
                    width: data.width || 4
                });
            } else if (data.type === 'clear') {
                // @ts-ignore
                room.gameState.pictionaryState.lines = [];
            }
            io.to(room.id).emit('draw_update', data);
        }
    }

    handlePictionaryGuess(io: Server, room: Room, playerId: string, guess: string) {
        // @ts-ignore
        if (room.gameType !== 'pictionary' || !room.gameState.pictionaryState) return;

        // @ts-ignore
        const targetWord = room.gameState.pictionaryState.word.toLowerCase();
        const userGuess = guess.trim().toLowerCase();
        const player = room.players.find(p => p.id === playerId);

        if (userGuess === targetWord) {
            this.handlePictionaryManualWin(io, room, playerId);
        } 
        else {
            io.to(room.id).emit('pictionary_wrong_guess', {
                pseudo: player?.pseudo,
                text: guess
            });
        }
    }

    handlePictionaryManualWin(io: Server, room: Room, winnerId: string) {
        if (room.gameType !== 'pictionary') return;

        const winner = room.players.find(p => p.id === winnerId);
        if (winner) winner.score += 5;

        // @ts-ignore
        const drawer = room.players.find(p => p.id === room.gameState.pictionaryState?.drawerId);
        if (drawer) drawer.score += 2;

        // @ts-ignore
        room.gameState.nextDrawerId = winnerId;

        io.to(room.id).emit('round_results', {
            type: 'pictionary',
            winnerId: winnerId,
            // @ts-ignore
            word: room.gameState.pictionaryState?.word,
            // @ts-ignore
            drawerId: room.gameState.pictionaryState?.drawerId
        });

        this.stopTimer(room);
    }

    // ==========================================
    //           PHRASEUR / MEME MASTER
    // ==========================================
    handleInput(io: Server, room: Room, playerId: string, text: string) {
        if (room.gameType !== 'phraseur' && room.gameType !== 'meme_master') return;
        
        if (!room.gameState.votes) room.gameState.votes = {};
        room.gameState.votes[playerId] = text; 

        io.to(room.id).emit('player_voted', { playerId });

        const totalAnswers = Object.keys(room.gameState.votes).length;
        if (totalAnswers >= room.players.length) {
            this.startPhraseurVotingPhase(io, room);
        }
    }

    startPhraseurVotingPhase(io: Server, room: Room) {
        // @ts-ignore
        room.gameState.phraseurPhase = 'selecting';
        
        const answersList = Object.entries(room.gameState.votes).map(([pid, txt]) => ({
            playerId: pid,
            text: txt 
        }));

        for (let i = answersList.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [answersList[i], answersList[j]] = [answersList[j], answersList[i]];
        }

        // @ts-ignore
        room.gameState.tempTexts = { ...room.gameState.votes };
        room.gameState.votes = {}; 

        io.to(room.id).emit('phraseur_phase_selecting', {
            answers: answersList
        });
    }

    // ==========================================
    //               UNDERCOVER (v2 - custom rules)
    // ==========================================
    startUndercoverRound(io: Server, room: Room) {
        const wordsList = Array.isArray(UNDERCOVER_WORDS) ? UNDERCOVER_WORDS : [];
        if (wordsList.length === 0) return;

        const wordPair = this.getUniqueRandom(wordsList, []);
        const players = room.players;
        const n = players.length;

        // --- CONFIG CUSTOM ---
        // undercoverCount: 1 par défaut, max floor((n-1)/2) pour garder une majorité de civils
        // mrWhite: true pour activer le rôle bonus (1 joueur sans mot)
        const cfg: any = room.gameConfig || {};
        const requestedSpies = Math.max(1, Math.min(3, parseInt(cfg.undercoverCount) || 1));
        const maxAllowedSpies = Math.max(1, Math.floor((n - 1) / 2));
        const numSpies = Math.min(requestedSpies, maxAllowedSpies);
        const wantMrWhite = !!cfg.mrWhite && n >= 4; // Mr. White seulement à 4+ joueurs

        // --- DISTRIBUTION DES RÔLES ---
        // Fisher-Yates shuffle pour répartir aléatoirement
        const shuffled = [...players];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        const spyIds: string[] = shuffled.slice(0, numSpies).map(p => p.id);
        const mrWhiteId: string | null = wantMrWhite ? shuffled[numSpies]?.id || null : null;

        room.gameState.currentRound = 1;
        room.gameState.maxRounds = 1;
        room.gameState.votes = {};
        // @ts-ignore
        room.gameState.undercoverData = {
            spyIds,
            mrWhiteId,
            words: wordPair,
            // Compat ascendante : spyId = premier imposteur (au cas où un client v1 lit ça)
            spyId: spyIds[0] || '',
        } as any;

        room.gameState.currentQuestion = {
            id: `q_${Date.now()}`,
            type: 'undercover',
            text: "Démasquez l'intrus !"
        };

        // Envoi privé à chaque joueur de son rôle + mot
        players.forEach(player => {
            const isSpy = spyIds.includes(player.id);
            const isMrWhite = player.id === mrWhiteId;
            let role: 'civil' | 'undercover' | 'mr_white' = 'civil';
            let secretWord = wordPair.civil;

            if (isMrWhite) {
                role = 'mr_white';
                secretWord = ''; // Pas de mot pour Mr. White
            } else if (isSpy) {
                role = 'undercover';
                secretWord = wordPair.undercover;
            }

            io.to(player.socketId).emit('your_secret', { word: secretWord, role });
        });

        io.to(room.id).emit('new_round', {
            round: 1,
            total: 1,
            question: room.gameState.currentQuestion
        });

        room.status = 'playing';
        io.to(room.id).emit('room_updated', room);
    }

    endUndercoverRound(io: Server, room: Room) {
        const votes = room.gameState.votes;
        const results: Record<string, number> = {};
        Object.values(votes).forEach((v: any) => { results[v] = (results[v] || 0) + 1; });

        let eliminatedId: string | null = null;
        let maxVotes = -1;
        for (const [id, count] of Object.entries(results)) {
            if (count > maxVotes) { maxVotes = count; eliminatedId = id; }
        }

        const data = room.gameState.undercoverData as any;
        if (!data) return;

        // Compat : spyIds (v2) ou spyId (v1)
        let spyIds: string[] = [];
        if (Array.isArray(data.spyIds) && data.spyIds.length > 0) {
            spyIds = data.spyIds;
        } else if (data.spyId) {
            spyIds = [data.spyId];
        }
        const mrWhiteId: string | null = data.mrWhiteId || null;

        const eliminatedWasSpy = eliminatedId !== null && spyIds.includes(eliminatedId);
        const eliminatedWasMrWhite = eliminatedId !== null && eliminatedId === mrWhiteId;

        let winnerTeam: 'civils' | 'spy' | 'mr_white';
        let eliminatedRole: 'undercover' | 'mr_white' | 'civil';

        if (eliminatedWasMrWhite) {
            // Mr. White éliminé → civils gagnent (et Mr. White peut tenter de deviner le mot pour rattraper - feature future)
            winnerTeam = 'civils';
            eliminatedRole = 'mr_white';
        } else if (eliminatedWasSpy) {
            winnerTeam = 'civils';
            eliminatedRole = 'undercover';
        } else {
            // Un civil a été éliminé : les imposteurs gagnent
            winnerTeam = 'spy';
            eliminatedRole = 'civil';
        }

        // Attribution des scores
        if (winnerTeam === 'civils') {
            room.players.forEach(p => {
                const isSpy = spyIds.includes(p.id);
                const isMrWhite = p.id === mrWhiteId;
                if (!isSpy && !isMrWhite) p.score += 1;
            });
        } else {
            // Les imposteurs (et Mr. White, par solidarité du chaos) gagnent 3 pts
            room.players.forEach(p => {
                if (spyIds.includes(p.id) || p.id === mrWhiteId) p.score += 3;
            });
        }

        io.to(room.id).emit('round_results', {
            type: 'undercover',
            votes: votes,
            scores: results,
            winnerId: eliminatedId,
            undercoverInfo: {
                // Compat ascendante : spyId = premier spy
                spyId: spyIds[0] || null,
                spyIds,
                mrWhiteId,
                eliminatedRole,
                winnerTeam,
                civilWord: data.words.civil,
                spyWord: data.words.undercover
            }
        });

        this.stopTimer(room);
    }

    // ==========================================
    //               CITE 3 TRUCS
    // ==========================================
    handleCite3Start(io: Server, room: Room) {
        // @ts-ignore
        if (room.gameType !== 'cite3' || !room.gameState.cite3State) return;

        // @ts-ignore
        room.gameState.cite3State.status = 'running';
        io.to(room.id).emit('cite3_status_update', { status: 'running' });

        this.stopTimer(room);
        room.gameState.timer = setTimeout(() => {
            this.startCite3Voting(io, room);
        }, 5500); 
    }

    startCite3Voting(io: Server, room: Room) {
        // @ts-ignore
        if (!room.gameState.cite3State) return;
        // @ts-ignore
        room.gameState.cite3State.status = 'voting';
        room.gameState.votes = {}; 
        io.to(room.id).emit('cite3_status_update', { status: 'voting' });
    }

    handleCite3Vote(io: Server, room: Room, voterId: string, vote: 'VALID' | 'FAIL') {
        // @ts-ignore
        if (room.gameType !== 'cite3' || room.gameState.cite3State?.status !== 'voting') return;
        // @ts-ignore
        if (voterId === room.gameState.cite3State.activePlayerId) return;

        if (!room.gameState.votes) room.gameState.votes = {};
        room.gameState.votes[voterId] = vote;

        io.to(room.id).emit('player_voted', { playerId: voterId });

        const votersCount = room.players.length - 1;
        const currentVotes = Object.keys(room.gameState.votes).length;

        if (currentVotes >= votersCount) {
            this.endCite3Round(io, room);
        }
    }

    endCite3Round(io: Server, room: Room) {
        const votes = room.gameState.votes;
        let valid = 0;
        let fail = 0;

        Object.values(votes).forEach(v => v === 'VALID' ? valid++ : fail++);

        const success = valid > fail;
        // @ts-ignore
        const activePlayer = room.players.find(p => p.id === room.gameState.cite3State?.activePlayerId);

        if (success && activePlayer) {
            activePlayer.score += 1;
        }

        io.to(room.id).emit('round_results', {
            type: 'cite3',
            success: success,
            activePlayerId: activePlayer?.id,
            score: { valid, fail }
        });

        this.stopTimer(room);
    }

    // ==========================================
    //                 CRYPTÉ
    // ==========================================
    startCrypteRound(io: Server, room: Room) {
        const category = room.gameConfig.category || 'easy';
        const list = this.getSafeList(CRYPTE_DATA, category, 'easy');
        const usedQs = room.gameState.usedQuestions || [];
        
        const q = this.getUniqueRandom(list, usedQs);
        room.gameState.usedQuestions.push(q.phrase);

        const activePlayer = room.players[room.gameState.currentRound % room.players.length];

        // @ts-ignore
        room.gameState.crypteState = {
            encryptedPhrase: q.phrase,
            correctAnswer: q.answer,
            // @ts-ignore
            phase: 'thinking', 
            // @ts-ignore
            activePlayerId: activePlayer.id
        };

        room.gameState.currentQuestion = {
            id: `q_${Date.now()}`,
            type: 'crypte',
            text: "Déchiffrez !",
            activePlayerId: activePlayer.id
        };

        io.to(room.id).emit('new_round', {
            round: room.gameState.currentRound + 1, 
            total: room.gameState.maxRounds,
            question: room.gameState.currentQuestion
        });

        io.to(room.id).emit('crypte_update', room.gameState.crypteState);
    }

    handleRevealCrypteAnswer(io: Server, room: Room) {
        // @ts-ignore
        const state = room.gameState.crypteState;
        if (!state) return;
        // @ts-ignore
        state.phase = 'voting';
        room.gameState.votes = {}; 
        io.to(room.id).emit('crypte_update', state);
    }

    handleCrypteVote(io: Server, room: Room, voterId: string, success: boolean) {
        // @ts-ignore
        const state = room.gameState.crypteState;
        // @ts-ignore
        if (room.gameType !== 'crypte' || state?.phase !== 'voting') return;
        // @ts-ignore
        if (voterId === state.activePlayerId) return;

        if (!room.gameState.votes) room.gameState.votes = {};
        room.gameState.votes[voterId] = success ? 'VALID' : 'FAIL';

        io.to(room.id).emit('player_voted', { playerId: voterId });

        const votersCount = room.players.length - 1;
        const currentVotes = Object.keys(room.gameState.votes).length;

        if (currentVotes >= votersCount) {
            this.endCrypteRound(io, room);
        }
    }

    endCrypteRound(io: Server, room: Room) {
        const votes = room.gameState.votes;
        let valid = 0;
        let fail = 0;
        
        Object.values(votes).forEach(v => v === 'VALID' ? valid++ : fail++);

        const success = valid > fail;
        // @ts-ignore
        const state = room.gameState.crypteState;

        if (success && state) {
            // @ts-ignore
            const winner = room.players.find(p => p.id === state.activePlayerId);
            if (winner) winner.score += 1;
        }

        io.to(room.id).emit('round_results', {
            type: 'crypte',
            success: success,
            correctAnswer: state?.correctAnswer,
            // @ts-ignore
            winnerId: success ? state?.activePlayerId : null
        });

        this.stopTimer(room);
    }

    // ==========================================
    //           LE PLUS PROCHE
    // ==========================================
    startClosestRound(io: Server, room: Room) {
        const category = room.gameConfig.category || 'general';
        const list = this.getSafeList(CLOSEST_DATA, category, 'general');
        const usedQs = room.gameState.usedQuestions || [];
        
        const q = this.getUniqueRandom(list, usedQs);
        room.gameState.usedQuestions.push(q.question);

        // RESET COMPLET DES VOTES PRÉCÉDENTS
        // @ts-ignore
        room.gameState.closestState = { correctAnswer: q.answer, guesses: {} };
        room.gameState.votes = {}; // Sécurité supplémentaire

        room.gameState.currentQuestion = {
            id: `q_${Date.now()}`,
            type: 'the_closest',
            text: q.question,
            unit: q.unit || ''
        };

        io.to(room.id).emit('new_round', {
            round: room.gameState.currentRound, 
            total: room.gameState.maxRounds,
            question: room.gameState.currentQuestion
        });
    }

    handleClosestGuess(io: Server, room: Room, playerId: string, guess: number) {
        // @ts-ignore
        if (room.gameType !== 'the_closest' || !room.gameState.closestState) return;

        // @ts-ignore
        room.gameState.closestState.guesses[playerId] = guess;
        io.to(room.id).emit('player_voted', { playerId });

        // --- CONDITION DE FIN ROBUSTE ---
        // @ts-ignore
        const guessesCount = Object.keys(room.gameState.closestState.guesses).length;
        
        if (guessesCount >= room.players.length) {
            this.endClosestRound(io, room);
        }
    }

    endClosestRound(io: Server, room: Room) {
        // @ts-ignore
        const state = room.gameState.closestState;
        if (!state) return;

        const target = state.correctAnswer;
        let bestDiff = Infinity;
        let winnerId: string | null = null;

        Object.entries(state.guesses).forEach(([pid, val]) => {
            // @ts-ignore
            const diff = Math.abs(val - target);
            if (diff < bestDiff) {
                bestDiff = diff;
                winnerId = pid;
            }
        });

        const winner = room.players.find(p => p.id === winnerId);
        if (winner) winner.score += 1;

        io.to(room.id).emit('round_results', {
            type: 'the_closest',
            correctAnswer: target,
            guesses: state.guesses,
            winnerId: winnerId
        });

        this.stopTimer(room);
    }

    // ==========================================
    //           TIC TAC BOOM (CORRIGÉ & ROBUSTE)
    // ==========================================
    
    startTickTockRound(io: Server, room: Room) {
        const category = room.gameConfig.category || 'party';
        
        // Initialisation des vies comme en local (3 vies)
        const alivePlayers = room.players.map(p => p.id);
        const playerLives: Record<string, number> = {};
        alivePlayers.forEach((id: string) => playerLives[id] = 3);
        
        const startPlayerId = alivePlayers[Math.floor(Math.random() * alivePlayers.length)];
        
        const list = this.getSafeList(SYLLABLES_DATA, category, 'party');
        const usedQs = room.gameState.usedQuestions || [];
        const initialSyllable = this.getUniqueRandom(list, usedQs);

        // @ts-ignore
        room.gameState.tickTockState = {
            syllable: initialSyllable,
            activePlayerId: startPlayerId,
            alivePlayers: alivePlayers,
            eliminatedPlayers: [],
            playerLives: playerLives, // Ajout vital !
            usedWords: [],
            isExploded: false
        };

        room.gameState.currentQuestion = {
            id: `q_${Date.now()}`,
            type: 'tick_tock',
            text: `Survivants : ${alivePlayers.length}`
        };

        io.to(room.id).emit('new_round', { round: 1, total: 1, question: room.gameState.currentQuestion });
        io.to(room.id).emit('tick_tock_update', room.gameState.tickTockState);

        this.startTickTockTimer(io, room, 12000); // 12 secondes pour commencer
    }

    startTickTockTimer(io: Server, room: Room, duration: number = 10000) {
        this.stopTimer(room);
        room.gameState.timer = setTimeout(() => {
            this.handleBoom(io, room);
        }, duration); 
    }

    handleTickTockInput(io: Server, room: Room, playerId: string, word: string) {
        // @ts-ignore
        const state = room.gameState.tickTockState;
        if (room.gameType !== 'tick_tock' || !state) return;
        if (state.activePlayerId !== playerId) return;
        if (state.isExploded) return; // Ignore input si déjà explosé

        const cleanWord = word.trim().toUpperCase();
        
        // Sécurité sur usedWords
        const alreadyUsed = state.usedWords || [];
        
        if (!cleanWord.includes(state.syllable)) return; 
        if (alreadyUsed.includes(cleanWord)) return; 
        if (cleanWord.length < 2) return; 

        this.stopTimer(room);

        state.usedWords.push(cleanWord);

        const currentIdx = state.alivePlayers.indexOf(playerId);
        const nextIdx = (currentIdx + 1) % state.alivePlayers.length;
        const nextPlayerId = state.alivePlayers[nextIdx];
        
        state.activePlayerId = nextPlayerId;

        const category = room.gameConfig.category || 'party';
        const list = this.getSafeList(SYLLABLES_DATA, category, 'party');
        
        // Nouvelle syllabe différente
        let newSyllable = this.getUniqueRandom(list, []);
        let attempts = 0;
        while (newSyllable === state.syllable && attempts < 10) {
            newSyllable = this.getUniqueRandom(list, []);
            attempts++;
        }
        
        state.syllable = newSyllable;
        state.lastWord = cleanWord;

        io.to(room.id).emit('tick_tock_update', state);
        
        // Timer aléatoire pour le stress (entre 5 et 12s)
        const randomTime = Math.floor(Math.random() * (12000 - 5000) + 5000);
        this.startTickTockTimer(io, room, randomTime);
    }

    handleBoom(io: Server, room: Room) {
        // @ts-ignore
        const state = room.gameState.tickTockState;
        if (!state) return;
        
        const loserId = state.activePlayerId;
        
        // Gestion des vies (Correction Tic Tac Boom)
        const currentLives = (state.playerLives && state.playerLives[loserId]) ? state.playerLives[loserId] : 0;
        const newLives = currentLives - 1;
        state.playerLives = { ...state.playerLives, [loserId]: newLives };

        state.isExploded = true;
        io.to(room.id).emit('tick_tock_update', state);

        setTimeout(() => {
            // Elimination seulement si plus de vies
            if (newLives <= 0) {
                state.alivePlayers = state.alivePlayers.filter((id: string) => id !== loserId);
                state.eliminatedPlayers.unshift(loserId);
            }

            // Fin de partie ?
            if (state.alivePlayers.length <= 1) {
                const winnerId = state.alivePlayers[0];
                const winner = room.players.find(p => p.id === winnerId);
                if (winner) winner.score += 5; // Bonus victoire

                io.to(room.id).emit('round_results', {
                    type: 'tick_tock',
                    winnerId: winnerId,
                    eliminated: state.eliminatedPlayers
                });
                return;
            }

            // On continue
            // Si le joueur est mort, on passe au suivant dans la liste des vivants
            // Sinon, le joueur perdant recommence (ou le suivant, au choix - ici le suivant pour fluidité)
            const currentIdx = state.alivePlayers.indexOf(loserId);
            let nextPlayerId;
            
            if (newLives <= 0) {
                // Joueur éliminé, le tour passe au suivant dans la nouvelle liste
                // On s'assure que l'index est valide
                 // Si loser était dernier, nextIdx = 0, sinon nextIdx = currentIdx (car liste a shifté)
                 // Mais comme on a déjà filtré loser, si on prend le même index, c'est le suivant.
                 const safeIdx = currentIdx >= state.alivePlayers.length ? 0 : currentIdx;
                 nextPlayerId = state.alivePlayers[safeIdx];
            } else {
                // Joueur vivant, on passe au suivant
                const nextIdx = (state.alivePlayers.indexOf(loserId) + 1) % state.alivePlayers.length;
                nextPlayerId = state.alivePlayers[nextIdx];
            }

            state.activePlayerId = nextPlayerId;
            state.isExploded = false;
            
            const category = room.gameConfig.category || 'party';
            const list = this.getSafeList(SYLLABLES_DATA, category, 'party');
            state.syllable = this.getUniqueRandom(list, []);
            state.usedWords = []; // Reset des mots pour la nouvelle bombe

            io.to(room.id).emit('tick_tock_update', state);
            this.startTickTockTimer(io, room, 10000);

        }, 3000); // 3s d'animation d'explosion
    }

    // ==========================================
    //           FIN DE JEU & NAVIGATION
    // ==========================================
    
    endGame(io: Server, room: Room) {
        console.log(`Fin auto : ${room.id}`);
        room.status = 'finished';
        io.to(room.id).emit('game_over', { players: room.players.sort((a, b) => b.score - a.score) });
    }

    backToLobby(io: Server, room: Room) {
        this.stopTimer(room);
        
        room.status = 'lobby';
        room.gameState.currentRound = 0;
        room.gameType = null;
        room.gameState.votes = {};
        room.gameState.usedQuestions = [];
        
        // Reset données spécifiques
        // @ts-ignore
        room.gameState.undercoverData = null;
        // @ts-ignore
        room.gameState.phraseurPhase = null;
        // @ts-ignore
        room.gameState.pictionaryState = null;
        // @ts-ignore
        room.gameState.memeImage = null;
        // @ts-ignore
        room.gameState.cite3State = null;
        // @ts-ignore
        room.gameState.tickTockState = null;
        // @ts-ignore
        room.gameState.closestState = null;
        // @ts-ignore
        room.gameState.crypteState = null;
        // @ts-ignore
        room.gameState.tempTexts = null;
        
        io.to(room.id).emit('room_updated', room);
    }

    forceEndGame(io: Server, room: Room) {
        console.log(`Arrêt forcé : ${room.id}`);
        this.backToLobby(io, room);
    }
}