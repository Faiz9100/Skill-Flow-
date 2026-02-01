import { useState } from "react";
import { LayoutGrid, TrendingUp, Activity, Users } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import "./Games.css";

export function TycoonGame() {
    const [services, setServices] = useState([]);
    const [marketShare, setMarketShare] = useState(0);
    const [newServiceName, setNewServiceName] = useState("");

    const addService = () => {
        if (!newServiceName) return;
        if (services.length >= 6) {
            toast.error("Max capacity reached!");
            return;
        }

        setServices([...services, {
            id: Date.now(),
            name: newServiceName,
            health: 100,
            requests: 0,
            status: 'healthy'
        }]);
        setNewServiceName("");
        setMarketShare(prev => Math.min(100, prev + 15));
        toast.success("Service Launched!");
    };

    const simulateTraffic = () => {
        if (services.length === 0) {
            toast.error("Launch services first!");
            return;
        }

        const newServices = services.map(s => {
            const load = Math.random();
            let health = s.health;

            // Random usage spike or failure
            if (load > 0.8) health = Math.max(0, health - 20);
            else health = Math.min(100, health + 5);

            return {
                ...s,
                health,
                requests: s.requests + Math.floor(Math.random() * 1000),
                status: health < 50 ? 'critical' : health < 80 ? 'degraded' : 'healthy'
            };
        });

        setServices(newServices);
        toast.info("Traffic Simulated: Check service health!");
    };

    return (
        <div className="game-wrapper">
            <div className="game-grid-3">
                {/* Architecture View */}
                <div style={{ gridColumn: 'span 2' }}>
                    <div className="game-card green-glow" style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: 0, right: 0, padding: '1rem', opacity: 0.5 }}>
                            <LayoutGrid style={{ width: '6rem', height: '6rem', color: 'rgba(34, 197, 94, 0.2)' }} />
                        </div>
                        <h3 className="game-title text-neon-green">Microservices Architecture</h3>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', alignItems: 'center', height: '300px' }}>
                            {services.length === 0 && (
                                <div style={{ color: '#64748b', textAlign: 'center', border: '2px dashed #334155', borderRadius: '0.75rem', padding: '2rem' }}>
                                    Launch your first service to begin!
                                </div>
                            )}
                            {services.map(s => (
                                <motion.div
                                    key={s.id}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    style={{
                                        width: '7rem', height: '7rem', borderRadius: '0.75rem', padding: '0.5rem',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                        cursor: 'pointer', position: 'relative',
                                        background: s.status === 'critical' ? 'rgba(127, 29, 29, 0.5)' : s.status === 'degraded' ? 'rgba(113, 63, 18, 0.5)' : 'rgba(20, 83, 45, 0.5)',
                                        border: `2px solid ${s.status === 'critical' ? '#ef4444' : s.status === 'degraded' ? '#eab308' : '#22c55e'}`
                                    }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <ServerIcon status={s.status} />
                                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', marginTop: '0.5rem', width: '100%', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</span>
                                    <div style={{ width: '100%', height: '0.25rem', marginTop: '0.25rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '999px', overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${s.health}%`, background: s.status === 'critical' ? '#ef4444' : '#22c55e' }} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', padding: '1rem', background: 'rgba(30, 41, 59, 0.5)', borderRadius: '0.75rem', border: '1px solid var(--game-border)' }}>
                            <input
                                value={newServiceName}
                                onChange={(e) => setNewServiceName(e.target.value)}
                                placeholder="Service Name (e.g. Auth)"
                                className="game-input"
                            />
                            <button onClick={addService} className="game-btn" style={{ background: '#16a34a', color: 'white', width: 'auto', whiteSpace: 'nowrap' }}>
                                Launch Service
                            </button>
                        </div>
                    </div>
                </div>

                {/* Economy Stats */}
                <div>
                    <div className="game-card green-glow" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                            <h3 className="game-title text-neon-green">
                                <TrendingUp className="w-5 h-5" /> Business Metrics
                            </h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div className="stat-box">
                                    <div className="label-text">Market Share</div>
                                    <div className="stat-number">{marketShare}%</div>
                                    <div style={{ width: '100%', height: '0.5rem', background: '#334155', borderRadius: '999px', overflow: 'hidden', marginTop: '0.5rem' }}>
                                        <div style={{ height: '100%', width: `${marketShare}%`, background: '#22c55e' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="stat-box">
                                        <Activity style={{ width: '1.25rem', height: '1.25rem', color: '#60a5fa', margin: '0 auto 0.25rem auto' }} />
                                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{services.length}</div>
                                        <div className="label-text">Services</div>
                                    </div>
                                    <div className="stat-box">
                                        <Users style={{ width: '1.25rem', height: '1.25rem', color: '#c084fc', margin: '0 auto 0.25rem auto' }} />
                                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{services.reduce((acc, s) => acc + s.requests, 0).toLocaleString()}</div>
                                        <div className="label-text">Requests</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button onClick={simulateTraffic} className="game-btn" style={{ background: '#2563eb', color: 'white', marginTop: '1.5rem' }}>
                            <Activity className="w-4 h-4" /> SIMULATE TRAFFIC
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ServerIcon({ status }) {
    const color = status === 'critical' ? '#ef4444' : status === 'degraded' ? '#eab308' : '#22c55e';
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="8" x="2" y="2" rx="2" ry="2" /><rect width="20" height="8" x="2" y="14" rx="2" ry="2" /><line x1="6" x2="6.01" y1="6" y2="6" /><line x1="6" x2="6.01" y1="18" y2="18" />
        </svg>
    )
}
