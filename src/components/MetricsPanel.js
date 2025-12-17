// src/components/MetricsPanel.js
import React from 'react';
import { BarChart3 } from 'lucide-react';

export default function MetricsPanel({ metrics }) {
    return (
        <div className="panel">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a78bfa' }}>
                <BarChart3 size={20} /> Live Metrics
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                
                {/* Avg Wait Time (Blue Box) */}
                <div style={{
                    background: '#3b82f6', // Solid Blue
                    padding: '16px',
                    borderRadius: '8px'
                }}>
                    <div style={{ fontSize: '0.75rem', color: '#dbeafe' }}>Avg Wait Time</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                        {metrics.avgSpeed || '0.00'}s
                    </div>
                </div>
                
                {/* Throughput (Green Box) - Placeholder */}
                <div style={{
                    background: '#10b981', // Solid Green
                    padding: '16px',
                    borderRadius: '8px'
                }}>
                    <div style={{ fontSize: '0.75rem', color: '#dcfce7' }}>Throughput</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                        0% 
                    </div>
                </div>

                {/* Congestion (Orange Box) */}
                <div style={{
                    background: '#f59e0b', // Solid Orange
                    padding: '16px',
                    borderRadius: '8px'
                }}>
                    <div style={{ fontSize: '0.75rem', color: '#fef3c7' }}>Congestion</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                        {metrics.congestion}%
                    </div>
                </div>
                
                {/* Other Indicator (Purple Box) - Placeholder */}
                <div style={{
                    background: '#8b5cf6', // Solid Purple
                    padding: '16px',
                    borderRadius: '8px'
                }}>
                    <div style={{ fontSize: '0.75rem', color: '#ede9fe' }}>Q-L Index</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                        0.00
                    </div>
                </div>
            </div>
        </div>
    );
}