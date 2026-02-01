import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { motion } from 'motion/react';
import { Play, Bot, Flag, Zap } from 'lucide-react';
import { toast } from 'sonner';
import './ArcadeGames.css';

const levels = [
    {
        id: 1,
        grid: [0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        width: 6,
        start: { x: 1, y: 1 },
        goal: { x: 3, y: 3 },
        hint: 'Move right 2 times, then down 2 times.'
    },
    {
        id: 2,
        grid: [0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        width: 6,
        start: { x: 1, y: 1 },
        goal: { x: 5, y: 3 },
        hint: 'Use a loop: for(let i=0; i<4; i++) { ... }'
    },
    {
        id: 3,
        grid: [2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        width: 6,
        start: { x: 0, y: 0 },
        goal: { x: 5, y: 0 },
        hint: 'Move straight to the flag.'
    },
    {
        id: 4,
        grid: [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
        width: 6,
        start: { x: 0, y: 0 },
        goal: { x: 5, y: 4 },
        hint: 'Combine moves to traverse across.'
    }
];

export default function LogicPath() {
    const [levelIndex, setLevelIndex] = useState(0);
    const [code, setCode] = useState('// Guide the bot to the flag\ncharacter.move("right");');
    const [playerPos, setPlayerPos] = useState(levels[0].start);
    const [consoleLogs, setConsoleLogs] = useState([]);

    const level = levels[levelIndex];

    useEffect(() => {
        setPlayerPos(level.start);
        setCode('// Guide the bot to the flag\ncharacter.move("right");');
        setConsoleLogs([]);
    }, [levelIndex]);

    const runCode = async () => {
        let moves = [];
        let x = level.start.x;
        let y = level.start.y;

        const character = {
            move: (dir) => {
                if (dir === 'right') x = Math.min(level.width - 1, x + 1);
                if (dir === 'left') x = Math.max(0, x - 1);
                if (dir === 'down') y = Math.min(level.width - 1, y + 1);
                if (dir === 'up') y = Math.max(0, y - 1);
                moves.push({ x, y });
            }
        };

        try {
            // Safe eval
            new Function('character', code)(character);

            setConsoleLogs([{ type: 'success', msg: `Executing ${moves.length} moves...` }]);

            // Animate
            for (let i = 0; i < moves.length; i++) {
                setPlayerPos(moves[i]);
                await new Promise(r => setTimeout(r, 300));
            }

            // Check Win
            if (x === level.goal.x && y === level.goal.y) {
                toast.success("Level Cleared!");
                if (levelIndex < levels.length - 1) {
                    setTimeout(() => setLevelIndex(prev => prev + 1), 1000);
                } else {
                    toast.success("All Logic Levels Completed!");
                }
            } else {
                toast.error("Bot got lost...");
            }
        } catch (err) {
            setConsoleLogs(prev => [...prev, { type: 'error', msg: err.message }]);
        }
    };

    return (
        <div className="arcade-game-container">
            <div className="arcade-header">
                <div className="arcade-title">
                    <Bot className="w-6 h-6 text-emerald-400" />
                    <span>Logic Path</span>
                </div>
                <div className="level-badge">Level {levelIndex + 1}/{levels.length}</div>
            </div>

            <div className="arcade-grid">
                <div className="arcade-panel arcade-panel-left flex flex-col items-center justify-center">
                    <div className="logic-grid-container" style={{ gridTemplateColumns: `repeat(${level.width}, 1fr)` }}>
                        {level.grid.map((cell, i) => {
                            const cx = i % level.width;
                            const cy = Math.floor(i / level.width);
                            const isGoal = cx === level.goal.x && cy === level.goal.y;
                            const isPlayer = cx === playerPos.x && cy === playerPos.y;

                            return (
                                <div key={i} className={`logic-cell ${cell === 1 ? 'logic-goal' : ''} ${cell === 9 ? 'logic-wall' : ''}`}>
                                    {isGoal && <Flag className="text-emerald-400 w-5 h-5" />}
                                    {isPlayer && (
                                        <motion.div layoutId="player" className="logic-player">
                                            <Bot className="text-blue-400 w-8 h-8 drop-shadow-lg" />
                                        </motion.div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-6 p-4 bg-slate-800/80 rounded-lg border border-slate-700 w-full max-w-sm">
                        <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold mb-1">
                            <Zap className="w-3 h-3" /> Mission Brief
                        </div>
                        <p className="text-slate-400 text-xs font-mono">{level.hint}</p>
                    </div>
                </div>

                <div className="arcade-panel arcade-panel-right">
                    <div className="monaco-editor-wrapper">
                        <Editor
                            height="100%"
                            defaultLanguage="javascript"
                            theme="vs-dark"
                            value={code}
                            onChange={setCode}
                            options={{ minimap: { enabled: false }, fontSize: 13, fontFamily: "'Fira Code', monospace" }}
                        />
                    </div>

                    <div className="arcade-console mt-4">
                        {consoleLogs.map((log, i) => (
                            <div key={i} className={log.type === 'error' ? 'console-error' : 'console-success'}>
                                &gt; {log.msg}
                            </div>
                        ))}
                        {!consoleLogs.length && <div className="text-gray-500">&gt; Ready for input...</div>}
                    </div>

                    <button className="arcade-btn arcade-btn-primary w-full py-3 mt-4" onClick={runCode}>
                        <Play className="w-4 h-4" /> Run Program
                    </button>
                </div>
            </div>
        </div>
    );
}
