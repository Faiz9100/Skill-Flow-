import { useState } from "react";
import { Plus, Globe, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import "./Games.css";

export function ApiEmpireGame() {
    const [endpoints, setEndpoints] = useState([]);
    const [path, setPath] = useState("");
    const [method, setMethod] = useState("GET");
    const [latency, setLatency] = useState("");
    const [errorRate, setErrorRate] = useState("");

    const handleAddEndpoint = (e) => {
        e.preventDefault();
        if (!path || !latency || !errorRate) {
            toast.error("Please fill all fields");
            return;
        }

        const endpoint = {
            id: Date.now(),
            path,
            method,
            latency: parseInt(latency),
            errorRate: parseInt(errorRate),
        };

        setEndpoints([...endpoints, endpoint]);
        setPath("");
        setLatency("");
        setErrorRate("");
        toast.success("Endpoint added!");
    };

    const calculateScore = (ep) => Math.max(0, 100 - (ep.latency / 50) - (ep.errorRate * 5));

    const totalScore = Math.round(
        endpoints.length > 0
            ? endpoints.reduce((acc, ep) => acc + calculateScore(ep), 0) / endpoints.length
            : 0
    );

    return (
        <div className="game-wrapper">
            <div className="game-grid-2">
                {/* Designer Panel */}
                <div className="game-card pink-glow">
                    <h3 className="game-title text-neon-pink">
                        <Globe className="w-5 h-5" /> API Designer
                    </h3>

                    <form onSubmit={handleAddEndpoint} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label className="label-text">Endpoint Path</label>
                            <input
                                type="text"
                                value={path}
                                onChange={(e) => setPath(e.target.value)}
                                placeholder="/users"
                                className="game-input"
                            />
                        </div>

                        <div>
                            <label className="label-text">Method</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {["GET", "POST", "PUT", "DELETE"].map(m => (
                                    <button
                                        type="button"
                                        key={m}
                                        onClick={() => setMethod(m)}
                                        className={`method-btn ${method === m ? "active" : ""}`}
                                    >
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label className="label-text">Latency (ms)</label>
                                <input
                                    type="number"
                                    value={latency}
                                    onChange={(e) => setLatency(e.target.value)}
                                    placeholder="200"
                                    min="50" max="5000"
                                    className="game-input"
                                />
                            </div>
                            <div>
                                <label className="label-text">Error Rate (%)</label>
                                <input
                                    type="number"
                                    value={errorRate}
                                    onChange={(e) => setErrorRate(e.target.value)}
                                    placeholder="1"
                                    min="0" max="20"
                                    className="game-input"
                                />
                            </div>
                        </div>

                        <button type="submit" className="game-btn btn-primary">
                            <Plus className="w-4 h-4 mr-2" /> CREATE ENDPOINT
                        </button>
                    </form>

                    <div style={{ marginTop: '2rem' }}>
                        <h4 className="label-text" style={{ marginBottom: '0.75rem' }}>Active Endpoints</h4>
                        <div className="custom-scrollbar" style={{ maxHeight: '200px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                            {endpoints.length === 0 && <p style={{ color: '#475569', textAlign: 'center', fontSize: '0.875rem', padding: '1rem' }}>No endpoints yet. Start building!</p>}
                            {endpoints.map(ep => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    key={ep.id}
                                    className="list-item"
                                >
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                            <span className={`game-badge ${ep.method === 'GET' ? 'badge-blue' :
                                                    ep.method === 'POST' ? 'badge-green' :
                                                        ep.method === 'PUT' ? 'badge-orange' : 'badge-red'
                                                }`}>{ep.method}</span>
                                            <span style={{ fontFamily: 'monospace', fontSize: '0.875rem', color: '#e2e8f0' }}>{ep.path}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', color: '#64748b' }}>
                                            <span>{ep.latency}ms</span>
                                            <span>{ep.errorRate}% Err</span>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div className="text-neon-pink" style={{ fontSize: '1.125rem', fontWeight: '700' }}>{Math.round(calculateScore(ep))}</div>
                                        <div className="label-text" style={{ fontSize: '0.625rem' }}>Score</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="game-card purple-glow">
                        <h3 className="game-title text-neon-purple">
                            <TrendingUp className="w-5 h-5" /> Marketplace Stats
                        </h3>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div className="stat-box">
                                <div className="stat-number" style={{ background: 'linear-gradient(to right, var(--neon-pink), var(--neon-purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    {totalScore}
                                </div>
                                <div className="label-text" style={{ marginTop: '0.25rem' }}>Total Score</div>
                            </div>
                            <div className="stat-box">
                                <div className="stat-number" style={{ color: '#e2e8f0' }}>
                                    #{totalScore > 900 ? 1 : totalScore > 500 ? 3 : 10}
                                </div>
                                <div className="label-text" style={{ marginTop: '0.25rem' }}>Global Rank</div>
                            </div>
                        </div>

                        <h4 className="label-text" style={{ marginBottom: '0.75rem' }}>Leaderboard</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {[
                                { rank: 1, name: 'AI Bot', score: 950 },
                                { rank: 2, name: 'Pro Dev', score: 850 },
                                { rank: 3, name: 'You', score: totalScore }
                            ].sort((a, b) => b.score - a.score).map((entry, idx) => (
                                <div key={idx} className="list-item" style={{ background: entry.name === 'You' ? 'rgba(88, 28, 135, 0.2)' : undefined, border: entry.name === 'You' ? '1px solid rgba(168, 85, 247, 0.3)' : undefined }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: '700', background: idx === 0 ? '#eab308' : '#334155', color: idx === 0 ? '#0f172a' : '#94a3b8' }}>
                                            {idx + 1}
                                        </div>
                                        <span style={{ fontSize: '0.875rem', fontWeight: '500', color: entry.name === 'You' ? '#c084fc' : '#94a3b8' }}>{entry.name}</span>
                                    </div>
                                    <span style={{ fontFamily: 'monospace', fontWeight: '700', color: '#e2e8f0' }}>{entry.score}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
