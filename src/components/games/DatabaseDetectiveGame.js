import { useState } from "react";
import { Zap, Clock, Search, Play } from "lucide-react";
import { toast } from "sonner";
import "./Games.css";

export function DatabaseDetectiveGame() {
    const [query, setQuery] = useState("SELECT u.id, u.name, o.total FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE u.active = 1;");
    const [executionPlan, setExecutionPlan] = useState(null);
    const [executionTime, setExecutionTime] = useState(null);
    const [optimizations, setOptimizations] = useState(0);

    const runQuery = () => {
        let baseTime = 450;
        if (query.includes('INDEX') || query.includes('indexed')) {
            baseTime = Math.max(80, baseTime - (optimizations * 100));
        }
        const time = Math.floor(baseTime + (Math.random() * 30 - 15));
        setExecutionTime(time);

        // Determine status
        if (time < 100) toast.success("Excellent! Query is highly optimized!");
        else if (time < 200) toast("Good optimization! Still room for improvement.");

        setExecutionPlan({
            cost: Math.round(Math.max(80, 350 - optimizations * 100)),
            scanType: optimizations > 0 ? "Index Scan" : "Seq Scan",
            rows: 1245
        });
    };

    const optimizeQuery = () => {
        if (optimizations < 3) {
            setOptimizations(prev => prev + 1);
            const suggestions = [
                'Add INDEX on users(email) - This will speed up the filter',
                'Add INDEX on orders(user_id) - This will speed up the join',
                'Use EXPLAIN ANALYZE to profile the actual execution'
            ];
            toast.info(`Tip: ${suggestions[optimizations]}`);

            if (!query.includes('INDEX')) {
                setQuery(prev => prev + '\n-- Applied optimization');
            }
        } else {
            toast.success("Query is fully optimized!");
        }
    };

    return (
        <div className="game-wrapper">
            <div className="game-grid-3">
                {/* Editor */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', gridColumn: 'span 2' }}>
                    <div className="game-card cyan-glow" style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '0.25rem' }}>
                        <div style={{ padding: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--game-border)', background: 'rgba(30, 41, 59, 0.8)' }}>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <div style={{ width: '0.75rem', height: '0.75rem', borderRadius: '50%', background: '#ef4444' }} />
                                <div style={{ width: '0.75rem', height: '0.75rem', borderRadius: '50%', background: '#eab308' }} />
                                <div style={{ width: '0.75rem', height: '0.75rem', borderRadius: '50%', background: '#22c55e' }} />
                            </div>
                            <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#94a3b8' }}>query_editor.sql</span>
                        </div>
                        <textarea
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            style={{ flex: 1, background: '#020617', padding: '1rem', fontFamily: 'monospace', fontSize: '0.875rem', color: '#67e8f9', border: 'none', resize: 'none', outline: 'none' }}
                            spellCheck="false"
                        />
                        <div style={{ padding: '0.75rem', background: 'rgba(30, 41, 59, 0.5)', borderTop: '1px solid var(--game-border)', display: 'flex', gap: '0.75rem' }}>
                            <button onClick={runQuery} className="game-btn btn-cyan" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
                                <Play className="w-4 h-4" /> Run Query
                            </button>
                            <button onClick={optimizeQuery} className="game-btn btn-outline-cyan" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
                                <Zap className="w-4 h-4" /> Auto-Optimize
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="game-card cyan-glow">
                        <h3 className="game-title text-neon-cyan">
                            <Clock className="w-5 h-5" /> Performance
                        </h3>
                        <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                            <div style={{ fontSize: '2.25rem', fontWeight: '900', color: !executionTime ? '#475569' : executionTime < 100 ? '#4ade80' : executionTime < 300 ? '#eab308' : '#f87171' }}>
                                {executionTime ? `${executionTime}ms` : '--'}
                            </div>
                            <div className="label-text">Execution Time</div>
                        </div>
                    </div>

                    <div className="game-card" style={{ height: '100%' }}>
                        <h3 className="game-title" style={{ color: '#cbd5e1' }}>
                            <Search className="w-5 h-5" /> Analysis
                        </h3>
                        {executionPlan ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem' }}>
                                <div className="list-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <div className="label-text">Scan Type</div>
                                    <div className="text-neon-cyan" style={{ fontFamily: 'monospace' }}>{executionPlan.scanType}</div>
                                </div>
                                <div className="list-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <div className="label-text">Estimated Cost</div>
                                    <div className="text-neon-cyan" style={{ fontFamily: 'monospace' }}>{executionPlan.cost}</div>
                                </div>
                                <div className="list-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <div className="label-text">Rows Affected</div>
                                    <div className="text-neon-cyan" style={{ fontFamily: 'monospace' }}>{executionPlan.rows}</div>
                                </div>
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', color: '#475569', padding: '2rem 0', fontSize: '0.875rem' }}>
                                Run a query to see execution plan
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
