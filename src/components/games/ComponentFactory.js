import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Eye, RotateCcw, Package, Layers } from 'lucide-react';
import { toast } from 'sonner';
import './ArcadeGames.css';

const levels = [
    {
        id: 1,
        title: 'User Profile Card',
        specs: [
            'Container class: "card"',
            'Image (avatar)',
            'Name header (h2)',
            'Bio paragraph (p)',
            'Follow button'
        ],
        initialCode: `<!-- Build a Profile Card -->
<div class="card">
  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" class="avatar" />
  <h2>Sarah Anderson</h2>
  <!-- Add bio and button here -->
  
</div>

<style>
.card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  text-align: center;
  color: #1e293b;
  width: 280px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-bottom: 16px;
  background: #f1f5f9;
}
h2 { margin: 0 0 8px 0; font-size: 1.25rem; font-weight: bold; }
/* Add more styles */
</style>`
    },
    {
        id: 2,
        title: 'Product Price Card',
        specs: [
            'Product name and price',
            'Discount percentage badge',
            'Add to Cart button',
            'Card styling'
        ],
        initialCode: `<!-- Build a Product Card -->
<div class="product-card">
  <h3>Wireless Headphones</h3>
  <div class="price">$199.99 <span class="badge">20% OFF</span></div>
  
  <!-- Add button here -->
  
</div>

<style>
.product-card {
  background: white;
  padding: 20px;
  border-radius: 16px;
  color: #333;
  width: 300px;
}
.price { font-size: 24px; font-weight: bold; color: #2563eb; margin: 10px 0; }
.badge { background: #fee2e2; color: #ef4444; font-size: 12px; padding: 4px 8px; border-radius: 999px; vertical-align: middle; }
/* Add button style */
</style>`
    },
    {
        id: 3,
        title: 'Data Table',
        specs: [
            'Table structure (thead, tbody)',
            'Headers: ID, Name, Status',
            'At least 2 rows of data',
            'Striped or hover styles'
        ],
        initialCode: `<!-- Build a Data Table -->
<table class="data-table">
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <!-- Add rows here -->
    
  </tbody>
</table>

<style>
.data-table { width: 100%; border-collapse: collapse; background: white; color: #333; border-radius: 8px; overflow: hidden; }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
th { background: #f8fafc; font-weight: 600; }
/* Add hover effect */
</style>`
    }
];

export default function ComponentFactory() {
    const [levelIndex, setLevelIndex] = useState(0);
    const [code, setCode] = useState(levels[0].initialCode);

    const level = levels[levelIndex];

    useEffect(() => {
        setCode(level.initialCode);
    }, [levelIndex]);

    const nextLevel = () => {
        if (levelIndex < levels.length - 1) {
            setLevelIndex(prev => prev + 1);
            toast.success("Blueprint Approved! Moving directly to next production line.", { icon: '🏭' });
        } else {
            toast.success("Factory Certified! You are a Component Master.", { duration: 5000 });
        }
    };

    return (
        <div className="arcade-game-container">
            <div className="arcade-header">
                <div className="arcade-title">
                    <Package className="w-6 h-6 text-purple-400" />
                    <span>Component Factory</span>
                </div>
                <div className="level-badge">Level {levelIndex + 1}/{levels.length}</div>
            </div>

            <div className="arcade-grid bg-slate-900">
                {/* Left: Specs & Preview */}
                <div className="arcade-panel arcade-panel-left overflow-hidden flex flex-col">
                    <div className="instruction-box shrink-0">
                        <div className="flex items-center gap-2 mb-2 text-purple-400 font-bold">
                            <Layers className="w-4 h-4" /> Specs
                        </div>
                        <ul className="spec-list">
                            {level.specs.map((spec, i) => (
                                <li key={i} className="spec-item">
                                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                                    {spec}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex-1 bg-slate-100 rounded-xl overflow-hidden relative flex flex-col">
                        <div className="bg-slate-200 p-2 text-xs text-slate-500 font-bold flex justify-between uppercase tracking-wider border-b border-slate-300">
                            <span>Live Render</span>
                            <Eye className="w-3 h-3" />
                        </div>
                        <div className="flex-1 p-8 overflow-auto flex justify-center items-center bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')]">
                            <div
                                className="safe-render-area transition-all"
                                dangerouslySetInnerHTML={{ __html: code }}
                            />
                        </div>
                    </div>
                </div>

                {/* Right: Editor */}
                <div className="arcade-panel arcade-panel-right flex flex-col">
                    <div className="flex justify-between items-center mb-2 shrink-0">
                        <span className="text-sm font-bold text-slate-400">MarkUp & Style</span>
                        <button onClick={() => setCode(level.initialCode)} className="text-xs text-slate-500 hover:text-white flex items-center gap-1">
                            <RotateCcw className="w-3 h-3" /> Reset
                        </button>
                    </div>

                    <div className="monaco-editor-wrapper flex-1 min-h-0">
                        <Editor
                            height="100%"
                            defaultLanguage="html"
                            theme="vs-dark"
                            value={code}
                            onChange={setCode}
                            options={{
                                minimap: { enabled: false },
                                fontSize: 13,
                                fontFamily: "'Fira Code', monospace",
                                padding: { top: 16 }
                            }}
                        />
                    </div>

                    <div className="mt-4 flex gap-4 shrink-0">
                        <button className="arcade-btn w-full justify-center bg-slate-700 hover:bg-slate-600" onClick={nextLevel}>
                            Approve & Next ➜
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
