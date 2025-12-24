// server/types/types.ts

export interface Player {
    socketId: string;
    id: string;
    pseudo: string;
    avatar: string;
    isHost: boolean;
    score: number;
}

export interface Room {
    id: string;
    players: Player[];
    status: 'lobby' | 'playing' | 'results' | 'finished'; 
    
    gameType: 'most_likely' | 'would_rather' | 'never_have_i_ever' | 'undercover' | 'red_flags' | 'phraseur' | 'pictionary' | 'meme_master' | 'cite3' | 'tick_tock' | 'the_closest' | 'crypte' | null;
    
    gameConfig: {
        category: string;
        rounds: number;
    };

    gameState: {
        currentRound: number;
        maxRounds: number;
        votes: Record<string, string>;
        currentQuestion: any | null;
        timer?: any;
        usedQuestions: string[];

        // Phraseur & Meme Master
        phraseurPhase?: 'writing' | 'selecting' | 'voting';
        tempTexts?: Record<string, string> | null; 

        // Meme Master
        memeImage?: string;

        // Pictionary
        pictionaryState?: {
            drawerId: string;
            word: string;
            lines: any[];
        } | null;
        
        // Stockage du prochain dessinateur (gagnant du tour précédent)
        nextDrawerId?: string | null;

        // Cite 3 Trucs
        cite3State?: {
            activePlayerId: string; 
            question: string;
            status: 'preparing' | 'running' | 'voting' | 'result';
        } | null;
        
        // Undercover
        undercoverData?: {
            spyId: string;
            words: { civil: string; undercover: string };
            phase?: 'distribution' | 'playing' | 'elimination_reveal' | 'finished';
            distributionIndex?: number; 
            alivePlayers?: string[]; 
            lastEliminatedId?: string | null; 
            winnerRole?: 'spy' | 'civil' | null; 
        } | null;

        // Tic Tac Boom (La Bombe) - UPDATED
        tickTockState?: {
            syllable: string;
            activePlayerId: string;
            usedWords: string[];
            // Mode Battle Royale & 3 Vies :
            alivePlayers: string[];               // Liste des ID des joueurs en vie
            eliminatedPlayers: string[];          // Liste des éliminés (ordre chronologique inverse)
            playerLives?: Record<string, number>; // Pour le mode local (3 vies)
            lastWord?: string;                    // Dernier mot validé
            isExploded?: boolean;                 // État d'animation d'explosion
        } | null;

        // Le Plus Proche (The Closest)
        closestState?: {
            correctAnswer: any; // 'any' pour accepter string ou number sans erreur
            guesses: Record<string, number>;
        } | null;

        // Crypté
        crypteState?: {
            encryptedPhrase: string;
            correctAnswer: string;
            phase: 'thinking' | 'voting' | 'result';
            activePlayerId: string;
            winnerId?: string | null;
            isFinished?: boolean;
        } | null;
    };
}