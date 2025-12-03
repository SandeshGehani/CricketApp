import { useState, useEffect } from 'react';
import { DatabaseService } from '../services/DatabaseService';
import { SyncService } from '../services/SyncService';

export const useScoring = (matchId) => {
    const [match, setMatch] = useState(null);
    const [striker, setStriker] = useState('');
    const [nonStriker, setNonStriker] = useState('');
    const [bowler, setBowler] = useState('');
    const [currentOver, setCurrentOver] = useState([]);
    const [totalRuns, setTotalRuns] = useState(0);
    const [wickets, setWickets] = useState(0);
    const [overs, setOvers] = useState(0);
    const [ballsInOver, setBallsInOver] = useState(0);

    useEffect(() => {
        if (matchId) {
            const matchData = DatabaseService.getMatch(matchId);
            setMatch(matchData);
            // TODO: Load existing score if resuming
        }
    }, [matchId]);

    const recordBall = (runs, extras, wicketType) => {
        // Logic for runs
        let runCount = runs;
        let extraCount = 0;
        let isLegalBall = true;

        if (extras === 'wide' || extras === 'no-ball') {
            isLegalBall = false;
            extraCount = 1; // Standard 1 run for wide/no-ball
            // In gully cricket, sometimes wide is just extra ball, sometimes run. Assuming standard.
        }

        const totalBallRuns = runCount + extraCount;
        setTotalRuns(prev => prev + totalBallRuns);

        // Sync to Online DB
        SyncService.syncMatch(matchId);
        SyncService.syncBall(matchId, { runs, extras, wicketType, over: overs, ball: ballsInOver + 1 });

        if (isLegalBall) {
            setBallsInOver(prev => prev + 1);
            if (ballsInOver + 1 === 6) {
                setOvers(prev => prev + 1);
                setBallsInOver(0);
                rotateStrike(); // End of over rotation
                // New bowler needed
                setBowler('');
            }
        }
    };

    const rotateStrike = () => {
        const temp = striker;
        setStriker(nonStriker);
        setNonStriker(temp);
    };

    return {
        match,
        striker, setStriker,
        nonStriker, setNonStriker,
        bowler, setBowler,
        totalRuns,
        wickets,
        overs,
        ballsInOver,
        recordBall
    };
};
