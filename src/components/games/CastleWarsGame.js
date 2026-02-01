import { useState } from "react";
import { Shield } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import "./Games.css";

export function CastleWarsGame() {
    const [towers, setTowers] = useState([]);
    const [wave, setWave] = useState(1);
    const [health, setHealth] = useState(100);
    const [score, setScore] = useState(0);
    const [isWaveActive, setIsWaveActive] = useState(false);

    const buildTower = (type) => {
        const tower = {
            id: Date.now(),
            type,
            colorClass: type === 'hook' ? 'tower-bg-green' : type === 'context' ? 'tower-bg-red' : type === 'custom' ? 'tower-bg-yellow' : 'tower-bg-blue'
        };
        setTowers([...towers, tower]);
        toast.success("Tower deployed!");
    };

    const startWave = () => {
        if (towers.length === 0) {
            toast.error("Build towers first!");
            return;
        }

        setIsWaveActive(true);
        toast("Wave Started! Enemies incoming...");

        setTimeout(() => {
            const damage = Math.max(0, (wave * 20) - (towers.length * 15));
            const newHealth = Math.max(0, health - damage);

            setHealth(newHealth);
            setIsWaveActive(false);

            if (newHealth <= 0) {
                toast.error(`Game Over! Final Score: ${score}`);
                setHealth(100);
                setTowers([]);
                setWave(1);
                setScore(0);
            } else {
                setScore(prev => prev + (wave * 100));
                setWave(prev => prev + 1);
                toast.success("Wave Defeated!");
            }
        }, 3000);
    };

    return (
        <div className="game-wrapper">
            <div className="game-grid-3">
                {/* Game Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', gridColumn: 'span 2' }}>
                    <div className="castle-container" style={{ minHeight: '350px' }}>
                        {/* Castle */}
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', zIndex: 10 }}>
                            <div style={{ fontSize: '4rem', marginRight: '1rem', cursor: 'pointer' }}>🏰</div>

                            {/* Towers */}
                            {towers.map((t) => (
                                <motion.div
                                    key={t.id}
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className={`tower-base ${t.colorClass}`}
                                >
                                    <div className="tower-top">
                                        <div className="crenel" />
                                        <div className="crenel" />
                                        <div className="crenel" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Enemies */}
                        {isWaveActive && (
                            <motion.div
                                initial={{ x: 300, opacity: 0 }}
                                animate={{ x: -200, opacity: 1 }}
                                transition={{ duration: 2 }}
                                style={{ position: 'absolute', bottom: '2.5rem', right: 0, fontSize: '2rem' }}
                            >
                                👾 👾 👾
                            </motion.div>
                        )}
                    </div>

                    {/* Controls */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                        <button onClick={() => buildTower('component')} className="game-card" style={{ height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0.5rem', cursor: 'pointer', border: '1px solid #3b82f6' }}>
                            <div style={{ width: '100%', height: '30px', background: '#3b82f6', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Component</span>
                        </button>
                        <button onClick={() => buildTower('hook')} className="game-card" style={{ height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0.5rem', cursor: 'pointer', border: '1px solid #22c55e' }}>
                            <div style={{ width: '100%', height: '30px', background: '#22c55e', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Hook</span>
                        </button>
                        <button onClick={() => buildTower('context')} className="game-card" style={{ height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0.5rem', cursor: 'pointer', border: '1px solid #ef4444' }}>
                            <div style={{ width: '100%', height: '30px', background: '#ef4444', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Context</span>
                        </button>
                        <button onClick={() => buildTower('custom')} className="game-card" style={{ height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0.5rem', cursor: 'pointer', border: '1px solid #eab308' }}>
                            <div style={{ width: '100%', height: '30px', background: '#eab308', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Custom</span>
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="game-card yellow-glow">
                        <h3 className="game-title text-neon-yellow">
                            <Shield className="w-5 h-5" /> Castle Status
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem', color: '#cbd5e1' }}>
                                    <span>Health</span>
                                    <span style={{ color: health < 50 ? '#ef4444' : '#22c55e', fontWeight: 'bold' }}>{health}%</span>
                                </div>
                                <div style={{ width: '100%', height: '0.5rem', background: '#1e293b', borderRadius: '999px', overflow: 'hidden' }}>
                                    <div style={{ height: '100%', width: `${health}%`, background: health < 50 ? '#ef4444' : '#22c55e', transition: 'width 0.5s' }} />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="stat-box">
                                    <div className="stat-number" style={{ fontSize: '1.5rem', color: '#f8fafc' }}>{wave}</div>
                                    <div className="label-text">Wave</div>
                                </div>
                                <div className="stat-box">
                                    <div className="stat-number" style={{ fontSize: '1.5rem', color: '#facc15' }}>{score}</div>
                                    <div className="label-text">Score</div>
                                </div>
                            </div>

                            <button
                                onClick={startWave}
                                disabled={isWaveActive}
                                className="game-btn"
                                style={{ background: '#ef4444', color: 'white' }}
                            >
                                {isWaveActive ? "IN COMBAT..." : "START WAVE"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
