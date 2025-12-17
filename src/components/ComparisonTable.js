// src/components/ComparisonTable.js
import React from 'react';
import { Table } from 'lucide-react';

export default function ComparisonTable({ history }) {
    return (
        <div className="panel">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f59e0b' }}>
                <Table size={20} /> Comparison History
            </h3>
            {history.length === 0 ? (
                <p style={{ color: '#9ca3af' }}>No completed runs. Press Reset after a simulation to save history.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Algorithm</th>
                            <th>Avg Speed</th>
                            <th>Congestion</th>
                            <th>Sim Time</th> {/* New header */}
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((h, i) => (
                            <tr key={i}>
                                <td style={{ fontWeight: '600' }}>{h.algorithm}</td>
                                <td style={{ color: '#60a5fa' }}>{h.avgSpeed}</td>
                                <td style={{ color: '#ef4444' }}>{h.congestion}</td>
                                <td style={{ color: '#10b981' }}>{h.simTime}</td> {/* New data field */}
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}