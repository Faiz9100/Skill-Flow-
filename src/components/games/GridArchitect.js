import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { motion } from 'motion/react';
import { Play, RotateCcw, LayoutGrid } from 'lucide-react';
import { toast } from 'sonner';
import './ArcadeGames.css';

const levels = [
    {
        id: 1,
        title: 'Two Columns',
        desc: 'Create a 2-column layout.',
        initialCode: `.grid-container {
  display: grid;
  /* Add code here */
  
}`,
        template: (
            <>
                <div className="grid-cell">Header 1</div>
                <div className="grid-cell">Header 2</div>
            </>
        ),
        validate: (style) => {
            // Basic validation: check if grid-template-columns has 2 tracks
            // We can check the count of spaces or values
            return style.gridTemplateColumns && style.gridTemplateColumns.trim().split(' ').length === 2;
        }
    },
    {
        id: 2,
        title: 'Responsive Trio',
        desc: 'Create a 3-column layout.',
        initialCode: `.grid-container {
  display: grid;
  gap: 10px;
  
}`,
        template: (
            <>
                <div className="grid-cell">Col 1</div>
                <div className="grid-cell">Col 2</div>
                <div className="grid-cell">Col 3</div>
                <div className="grid-cell">Col 4</div>
                <div className="grid-cell">Col 5</div>
                <div className="grid-cell">Col 6</div>
            </>
        ),
        validate: (style) => {
            // Check for 3 columns (repeat(3, 1fr) or 1fr 1fr 1fr)
            return style.gridTemplateColumns && (style.gridTemplateColumns.includes('repeat(3') || style.gridTemplateColumns.split(' ').length === 3);
        }
    },
    {
        id: 3,
        title: 'Sidebar Layout',
        desc: 'Create a layout with a 200px sidebar and fluid content.',
        initialCode: `.grid-container {
  display: grid;
  height: 100%;
  
}`,
        template: (
            <>
                <div className="grid-cell bg-indigo-500/20">Sidebar</div>
                <div className="grid-cell bg-slate-700/20">Main Content</div>
            </>
        ),
        validate: (style) => {
            const parts = style.gridTemplateColumns ? style.gridTemplateColumns.split(' ') : [];
            return parts.length === 2 && (parts[0].includes('200px'));
        }
    },
    {
        id: 4,
        title: 'Complex Dashboard',
        desc: 'Create a 4-column layout with 3 rows.',
        initialCode: `.grid-container {
  display: grid;
  gap: 4px;
  
}`,
        template: Array(12).fill(0).map((_, i) => <div key={i} className="grid-cell text-xs">{i + 1}</div>),
        validate: (style) => {
            const cols = style.gridTemplateColumns ? (style.gridTemplateColumns.includes('repeat(4') || style.gridTemplateColumns.split(' ').length === 4) : false;
            const rows = style.gridTemplateRows ? (style.gridTemplateRows.includes('repeat(3') || style.gridTemplateRows.split(' ').length === 3) : false;
            return cols && rows;
        }
    }
];

export default function GridArchitect() {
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
                if (key.includes('grid') || key.includes('gap') || key.includes('display')) {
                    newStyles[camelKey] = value.trim().replace('}', '');
                }
            }
        });
        setStyles(newStyles);
    }, [code]);

    const checkSolution = () => {
        if (level.validate(styles)) {
            toast.success("Structure Stable!", { icon: '🏗️' });
            if (levelIndex < levels.length - 1) {
                setTimeout(() => setLevelIndex(prev => prev + 1), 1000);
            } else {
                toast.success("Master Architect Certified!", { duration: 3000 });
            }
        } else {
            toast.error("Structural integrity failed.", { icon: '⚠️' });
        }
    };

    return (
        <div className="arcade-game-container">
            <div className="arcade-header">
                <div className="arcade-title">
                    <LayoutGrid className="w-6 h-6 text-orange-500" />
                    <span>Grid Architect</span>
                </div>
                <div className="level-badge">Level {levelIndex + 1}/{levels.length}</div>
            </div>

            <div className="arcade-grid">
                <div className="arcade-panel arcade-panel-left">
                    <div className="instruction-box">
                        <h3 className="text-orange-400 font-bold mb-1">{level.title}</h3>
                        <p className="text-slate-300 text-sm">{level.desc}</p>
                    </div>

                    <div className="arcade-preview-box items-start justify-start p-4 bg-slate-900/50">
                        <div
                            className="w-full h-full border border-slate-700 rounded-lg overflow-hidden transition-all duration-500"
                            style={{
                                display: 'grid',
                                ...styles
                            }}
                        >
                            {level.template}
                        </div>
                    </div>
                </div>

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
                            options={{ minimap: { enabled: false }, fontSize: 13, fontFamily: "'Fira Code', monospace" }}
                        />
                    </div>

                    <button className="arcade-btn arcade-btn-primary w-full py-3 mt-4" onClick={checkSolution}>
                        <Play className="w-4 h-4" /> Verify Structure
                    </button>
                </div>
            </div>
        </div>
    );
}
