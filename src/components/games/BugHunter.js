import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Bug, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import './ArcadeGames.css';

const levels = [
    {
        id: 1,
        title: 'Equality Check',
        desc: 'Fix the comparison operator bug.',
        initialCode: `function isEven(n) {
  // Bug: = assignment instead of comparison
  return n % 2 = 0;
}`,
        tests: [
            { input: 4, expected: true, desc: 'isEven(4)' },
            { input: 7, expected: false, desc: 'isEven(7)' }
        ]
    },
    {
        id: 2,
        title: 'String Length',
        desc: 'Fix the property access.',
        initialCode: `function getLength(str) {
  // Bug: length is a property, not a method
  return str.length();
}`,
        tests: [
            { input: "hello", expected: 5, desc: 'getLength("hello")' }
        ]
    },
    {
        id: 3,
        title: 'Off By One',
        desc: 'Fix the loop range sum.',
        initialCode: `function sumRange(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum + 1; // Bug: extra +1
}`,
        tests: [
            { input: 5, expected: 15, desc: 'sumRange(5) -> 15' },
            { input: 3, expected: 6, desc: 'sumRange(3) -> 6' }
        ]
    },
    {
        id: 4,
        title: 'Array Boundary',
        desc: 'Fix the last element access.',
        initialCode: `function getLast(arr) {
  // Bug: arr.length index is out of bounds
  return arr[arr.length];
}`,
        tests: [
            { input: [1, 2, 3], expected: 3, desc: 'getLast([1,2,3])' }
        ]
    },
    {
        id: 5,
        title: 'Logic Flaw',
        desc: 'Fix the boolean logic.',
        initialCode: `function isValidAge(age) {
  // Bug: should be && (AND) not || (OR)
  return age >= 18 || age < 120;
}`,
        tests: [
            // Wait, the bug description says OR vs AND, let's verify logic
            // age >= 18 AND age < 120 is usually valid.
            // age >= 18 OR age < 120 covers ALL numbers (since e.g. 5 is < 120, true).
            { input: 20, expected: true, desc: 'isValidAge(20)' },
            { input: 150, expected: false, desc: 'isValidAge(150)' },
            { input: 5, expected: false, desc: 'isValidAge(5)' }
        ]
    }
];

export default function BugHunter() {
    const [levelIndex, setLevelIndex] = useState(0);
    const [code, setCode] = useState(levels[0].initialCode);
    const [testResults, setTestResults] = useState([]);

    const level = levels[levelIndex];

    useEffect(() => {
        setCode(level.initialCode);
        setTestResults([]);
    }, [levelIndex]);

    const runTests = () => {
        let results = [];
        let allPassed = true;

        try {
            // Create a safe runner
            // We strip the function name to just get the body or use Function constructor with a return
            // But user edits the whole function. simpler to eval the whole code then call the function name.
            // Be careful with eval.
            // Extract function name
            const match = code.match(/function\s+(\w+)/);
            if (!match) throw new Error("Function name not found!");
            const fnName = match[1];

            // Eval the user's code definition
            // eslint-disable-next-line no-eval
            const userFn = eval(`(${code})`);
            // Wait, eval(`function foo() {}`) returns undefined in strict mode or body. 
            // Better: new Function(code + `; return ${fnName};`)

            const runner = new Function(code + `; return ${fnName};`)();

            level.tests.forEach(test => {
                try {
                    const result = runner(test.input);
                    const passed = result === test.expected;
                    if (!passed) allPassed = false;
                    results.push({
                        desc: test.desc,
                        passed,
                        msg: passed ? `Got ${result}` : `Expected ${test.expected}, got ${result}`
                    });
                } catch (e) {
                    allPassed = false;
                    results.push({ desc: test.desc, passed: false, msg: e.message });
                }
            });

            if (allPassed) {
                toast.success("All Tests Passed! Bug Squashed!", { icon: '🐛' });
                if (levelIndex < levels.length - 1) {
                    setTimeout(() => setLevelIndex(prev => prev + 1), 1500);
                } else {
                    toast.success("Elite Bug Hunter Status Achieved!", { duration: 5000 });
                }
            } else {
                toast.error("Some tests failed. Keep debugging!", { icon: '🐞' });
            }

        } catch (err) {
            allPassed = false;
            results.push({ desc: 'Syntax/Runtime Error', passed: false, msg: err.message });
        }

        setTestResults(results);
    };

    return (
        <div className="arcade-game-container">
            <div className="arcade-header">
                <div className="arcade-title">
                    <Bug className="w-6 h-6 text-red-500" />
                    <span>Bug Hunter</span>
                </div>
                <div className="level-badge">Level {levelIndex + 1}/{levels.length}</div>
            </div>

            <div className="arcade-grid">
                <div className="arcade-panel arcade-panel-left">
                    <div className="instruction-box">
                        <h3 className="text-red-400 font-bold mb-1">{level.title}</h3>
                        <p className="text-slate-300 text-sm">{level.desc}</p>
                    </div>

                    <div className="bg-slate-900 rounded-xl p-4 min-h-[300px] border border-slate-800">
                        <h4 className="text-xs font-bold text-slate-500 uppercase mb-4">Test Runner Output</h4>

                        <div className="space-y-2">
                            {testResults.length === 0 && <div className="text-slate-600 text-sm italic">Run tests to see results...</div>}
                            {testResults.map((res, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`p-3 rounded-lg border text-sm flex items-start gap-3 ${res.passed ? 'bg-emerald-900/20 border-emerald-800 text-emerald-300' : 'bg-red-900/20 border-red-800 text-red-300'}`}
                                >
                                    {res.passed ? <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" /> : <XCircle className="w-4 h-4 mt-0.5 shrink-0" />}
                                    <div>
                                        <div className="font-bold">{res.desc}</div>
                                        <div className="opacity-80 text-xs mt-1">{res.msg}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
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

                    <button className="arcade-btn arcade-btn-primary w-full py-3 mt-4" onClick={runTests}>
                        <Play className="w-4 h-4" /> Run Tests
                    </button>
                </div>
            </div>
        </div>
    );
}
