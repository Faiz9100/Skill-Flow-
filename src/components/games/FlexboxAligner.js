import React, { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { motion } from 'motion/react';
import { Play, RotateCcw, Layout, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import './ArcadeGames.css';

const levels = [
    {
        id: 1,
        title: 'Center Stage',
        desc: 'Move items to the CENTER horizontally.',
        initialCode: `.container {
  display: flex;
  /* Add code */
  
}`,
        ghosts: [
            { top: 20, left: 'calc(50% - 100px)', label: 1 },
            { top: 20, left: 'calc(50% - 30px)', label: 2 },
            { top: 20, left: 'calc(50% + 40px)', label: 3 }
        ],
        validate: (style) => style.justifyContent === 'center'
    },
    {
        id: 2,
        title: 'Space Ranger',
        desc: 'Distribute items with SPACE BETWEEN them.',
        initialCode: `.container {
  display: flex;
  
}`,
        ghosts: [
            { top: 20, left: 20, label: 1 },
            { top: 20, left: 'calc(50% - 30px)', label: 2 },
            { top: 20, right: 20, label: 3 }
        ],
        validate: (style) => style.justifyContent === 'space-between'
    },
    {
        id: 3,
        title: 'Vertical Limits',
        desc: 'Align items to the CENTER vertically.',
        initialCode: `.container {
  display: flex;
  height: 100%;
  
}`,
        ghosts: [
            { top: 'calc(50% - 30px)', left: 20, label: 1 },
            { top: 'calc(50% - 30px)', left: 90, label: 2 },
            { top: 'calc(50% - 30px)', left: 160, label: 3 }
        ],
        validate: (style) => style.alignItems === 'center'
    },
    {
        id: 4,
        title: 'The Column',
        desc: 'Stack items VERTICALLY and CENTER them.',
        initialCode: `.container {
  display: flex;
  height: 100%;
  
}`,
        ghosts: [
            { top: 'calc(50% - 100px)', left: 'calc(50% - 30px)', label: 1 },
            { top: 'calc(50% - 30px)', left: 'calc(50% - 30px)', label: 2 },
            { top: 'calc(50% + 40px)', left: 'calc(50% - 30px)', label: 3 }
        ],
        validate: (style) => style.flexDirection === 'column' && style.justifyContent === 'center'
    },
    {
        id: 5,
        title: 'Perfect Zen',
        desc: 'Center everything. Horizontally AND Vertically.',
        initialCode: `.container {
  display: flex;
  height: 100%;
  
}`,
        ghosts: [
            { top: 'calc(50% - 30px)', left: 'calc(50% - 30px)', label: 'Zen' }
        ],
        validate: (style) => style.justifyContent === 'center' && style.alignItems === 'center'
    }
];

export default function FlexboxAligner() {
    const [levelIndex, setLevelIndex] = useState(0);
    const [code, setCode] = useState(levels[0].initialCode);
    const [styles, setStyles] = useState({});

    const level = levels[levelIndex];

    useEffect(() => {
        setCode(level.initialCode);
        setStyles({});
    }, [levelIndex]);

    useEffect(() => {
        const newStyles = {};
        const rules = code.split(';');
        rules.forEach(rule => {
            const [key, value] = rule.split(':');
            if (key && value) {
                const camelKey = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
                if (['display', 'justifyContent', 'alignItems', 'flexDirection', 'height'].includes(camelKey)) {
                    newStyles[camelKey] = value.trim().replace('}', '');
                }
            }
        });
        setStyles(newStyles);
    }, [code]);

    const checkSolution = () => {
        if (level.validate(styles)) {
            toast.success("Perfect alignment!", { icon: '🎯' });
            if (levelIndex < levels.length - 1) {
                setTimeout(() => setLevelIndex(prev => prev + 1), 1000);
            } else {
                toast.success("Flexbox Master!", { duration: 3000 });
            }
        } else {
            toast.error("Not quite right...", { icon: '🤔' });
        }
    };

    return (
        <div className="arcade-game-container">
            <div className="arcade-header">
                <div className="arcade-title">
                    <Layout className="w-6 h-6 text-pink-500" />
                    <span>Flexbox Aligner</span>
                </div>
                <div className="level-badge">Level {levelIndex + 1}/{levels.length}</div>
            </div>

            <div className="arcade-grid">
                {/* Left Panel - Preview */}
                <div className="arcade-panel arcade-panel-left">
                    <div className="instruction-box">
                        <h3 className="text-pink-400 font-bold mb-1">{level.title}</h3>
                        <p className="text-slate-300 text-sm">{level.desc}</p>
                    </div>

                    <div className="arcade-preview-box">
                        {/* Ghosts */}
                        {level.ghosts.map((g, i) => (
                            <div key={i} className="ghost-item" style={{ top: g.top, left: g.left, right: g.right }}>
                                {g.label}
                            </div>
                        ))}

                        {/* Live Container */}
                        <motion.div
                            className="flex-game-container"
                            style={{
                                display: 'flex',
                                ...styles,
                                height: '100%',
                                minHeight: '300px',
                                padding: '20px'
                            }}
                            layout
                        >
                            {/* Render items based on level type - Level 5 usually has 1 or 3 items, assume 3 unless specified */}
                            {level.id === 5 ? (
                                <motion.div layoutId="item-1" className="flex-item-box">Zen</motion.div>
                            ) : (
                                [1, 2, 3].map(n => (
                                    <motion.div key={n} layoutId={`item-${n}`} className="flex-item-box m-1">
                                        {n}
                                    </motion.div>
                                ))
                            )}
                        </motion.div>
                    </div>
                </div>

                {/* Right Panel - Editor */}
                <div className="arcade-panel arcade-panel-right">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold text-slate-400">CSS Editor</span>
                        <button onClick={() => setCode(level.initialCode)} className="text-xs text-slate-500 hover:text-white flex items-center gap-1">
                            <RotateCcw className="w-3 h-3" /> Reset
                        </button>
                    </div>

                    <div className="monaco-editor-wrapper">
                        <Editor
                            height="100%"
                            defaultLanguage="css"
                            theme="vs-dark"
                            value={code}
                            onChange={setCode}
                            options={{ minimap: { enabled: false }, fontSize: 14, fontFamily: "'Fira Code', monospace" }}
                        />
                    </div>

                    <button className="arcade-btn arcade-btn-primary w-full py-3 mt-4" onClick={checkSolution}>
                        <Play className="w-4 h-4" /> Check Solution
                    </button>
                </div>
            </div>
        </div>
    );
}
