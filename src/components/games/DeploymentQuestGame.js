import { useState } from "react";
import { GitCommit, Box, CheckCircle2, Globe, Server, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import "./Games.css";

export function DeploymentQuestGame() {
    const [stage, setStage] = useState(0);

    const stages = [
        { name: "Commit", icon: GitCommit, color: "#60a5fa" }, // blue-400
        { name: "Build", icon: Box, color: "#facc15" },    // yellow-400
        { name: "Test", icon: CheckCircle2, color: "#4ade80" }, // green-400
        { name: "Staging", icon: Server, color: "#c084fc" },   // purple-400
        { name: "Production", icon: Globe, color: "#f87171" }  // red-400
    ];

    const tests = [
        { name: "Unit Tests", passed: true },
        { name: "Integration Tests", passed: stage > 2 ? true : false }, // Fails initially at stage 2
        { name: "E2E Tests", passed: true }
    ];

    const nextStage = () => {
        if (stage === 2 && !tests[1].passed) {
            toast.error("Integration tests failed! Fix them first.");
            return;
        }

        if (stage < 4) {
            setStage(prev => prev + 1);
            toast.success(`Advanced to ${stages[stage + 1].name}`);
        } else {
            toast.success("Deployed to Production successfully! You win! 🚀");
            setStage(0);
        }
    };

    const fixBug = () => {
        tests[1].passed = true; // Simulating fix
        toast.success("Bug fixed! Re-running tests...");
    };

    return (
        <div className="game-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Pipeline Visualizer */}
            <div className="game-card" style={{ overflowX: 'auto', padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minWidth: '600px', position: 'relative' }}>
                    {stages.map((s, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', alignItems: 'center', position: 'relative' }}>
                            <motion.div
                                animate={{
                                    scale: i === stage ? 1.1 : 1,
                                    opacity: i <= stage ? 1 : 0.3
                                }}
                                style={{
                                    zIndex: 10,
                                    background: '#1e293b',
                                    padding: '1rem',
                                    borderRadius: '0.75rem',
                                    border: `2px solid ${i <= stage ? '#6366f1' : '#334155'}`,
                                    boxShadow: i <= stage ? '0 0 15px rgba(99,102,241,0.3)' : 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    minWidth: '100px'
                                }}
                            >
                                <s.icon style={{ width: '1.5rem', height: '1.5rem', color: s.color }} />
                                <span style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>{s.name}</span>
                            </motion.div>
                            {i < stages.length - 1 && (
                                <div style={{ flex: 1, height: '4px', background: '#334155', margin: '0 0.5rem', position: 'relative', overflow: 'hidden' }}>
                                    {i < stage && <motion.div layoutId="line" style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: '#6366f1', width: '100%' }} />}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="game-grid-2">
                {/* Console / Actions */}
                <div className="game-card" style={{ borderColor: 'rgba(99, 102, 241, 0.3)', fontFamily: 'monospace', fontSize: '0.875rem', position: 'relative', minHeight: '300px' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '2rem', background: 'rgba(30, 41, 59, 1)', display: 'flex', alignItems: 'center', padding: '0 1rem', gap: '0.5rem', borderBottom: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '1rem 1rem 0 0' }}>
                        <div style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: '#ef4444' }} />
                        <div style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: '#eab308' }} />
                        <div style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: '#22c55e' }} />
                        <span style={{ marginLeft: '0.5rem', color: '#64748b' }}>pipeline_runner.sh</span>
                    </div>

                    <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ color: '#4ade80' }}>$ initiating pipeline...</div>
                        <div style={{ color: '#cbd5e1' }}>$ current stage: <span style={{ color: '#818cf8' }}>{stages[stage].name}</span></div>

                        {stage === 2 && (
                            <div style={{ padding: '1rem', background: 'rgba(127, 29, 29, 0.2)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '0.25rem', marginTop: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f87171', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                                    <AlertTriangle className="w-4 h-4" /> TEST FAILURE
                                </div>
                                {tests.map(t => (
                                    <div key={t.name} style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span>{t.name}</span>
                                        <span style={{ color: t.passed ? '#22c55e' : '#ef4444' }}>
                                            [{t.passed ? "PASS" : "FAIL"}]
                                        </span>
                                    </div>
                                ))}
                                {!tests[1].passed && (
                                    <button onClick={fixBug} style={{ marginTop: '1rem', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '0.25rem 0.75rem', borderRadius: '0.25rem', cursor: 'pointer', fontSize: '0.75rem' }}>
                                        Debug & Fix
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', display: 'flex', gap: '1rem' }}>
                        <button
                            onClick={() => setStage(Math.max(0, stage - 1))}
                            style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                            Rollback
                        </button>
                        <button
                            onClick={nextStage}
                            className="game-btn"
                            style={{ background: '#4f46e5', color: 'white', width: 'auto', padding: '0.5rem 1.5rem' }}
                        >
                            Advance Pipeline
                        </button>
                    </div>
                </div>

                {/* Info Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '2rem', background: 'rgba(30, 41, 59, 0.3)', borderRadius: '0.75rem', border: '1px dashed #334155' }}>
                    <div style={{ width: '4rem', height: '4rem', borderRadius: '50%', background: 'rgba(49, 46, 129, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                        <Server className="w-8 h-8" style={{ color: '#818cf8' }} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>CI/CD Best Practices</h3>
                    <p style={{ color: '#94a3b8', maxWidth: '300px', lineHeight: '1.5' }}>
                        {stage === 0 ? "Commit often with clear messages to keep track of changes." :
                            stage === 1 ? "Automated builds ensure code compiles correctly in a clean environment." :
                                stage === 2 ? "Never skip tests! They catch regressions before they hit production." :
                                    stage === 3 ? "Staging should be a mirror of production for final verification." :
                                        "Deploy with zero-downtime strategies for happy users!"}
                    </p>
                </div>
            </div>
        </div>
    );
}
