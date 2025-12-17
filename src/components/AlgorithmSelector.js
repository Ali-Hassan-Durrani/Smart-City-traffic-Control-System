// src/components/AlgorithmSelector.js
import React from 'react';
import { Cpu } from 'lucide-react';

export default function AlgorithmSelector({ algorithm, setAlgorithm }) {
    const algorithms = [
        { value: 'fuzzy', label: 'Fuzzy Logic', desc: 'Rule-based control' },
        { value: 'genetic', label: 'Genetic Algorithm', desc: 'Evolutionary optimization' },
        { value: 'qlearning', label: 'Q-Learning', desc: 'Reinforcement learning' }
    ];

    return (
        <div className="panel">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#60a5fa' }}>
                <Cpu size={20} /> AI Algorithms
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {algorithms.map(({ value, label, desc }) => (
                    <div 
                        key={value}
                        onClick={() => setAlgorithm(value)}
                        style={{
                            padding: '12px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            // Highlight the selected algorithm aggressively
                            background: algorithm === value ? 'rgba(59, 130, 246, 0.4)' : 'rgba(255, 255, 255, 0.05)',
                            borderLeft: algorithm === value ? '4px solid #3b82f6' : '4px solid transparent',
                            transition: 'all 0.2s ease',
                        }}
                    >
                        <strong style={{ display: 'block', marginBottom: '4px', color: algorithm === value ? 'white' : '#9ca3af' }}>
                            {label}
                        </strong>
                        <span style={{ fontSize: '0.75rem', color: algorithm === value ? '#dbeafe' : '#6b7280' }}>
                            {desc}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}