// src/components/SignalStatusPanel.js
import React from 'react';
import { Clock } from 'lucide-react';

export default function SignalStatusPanel({ intersections }) {
    return (
        <div className="panel">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={20} /> Intersection Status
            </h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginTop: '16px' }}>
                {intersections.map((signal, i) => (
                    <div key={i} style={{
                        flex: 1, 
                        background: 'rgba(0, 0, 0, 0.3)',
                        padding: '16px',
                        borderRadius: '12px',
                        // Match red/green border on the left
                        borderLeft: `5px solid ${signal.isGreen ? '#10b981' : '#ef4444'}` 
                    }}>
                        <div style={{ color: '#60a5fa', fontSize: '0.875rem', marginBottom: '8px' }}>
                            Intersection {i + 1}
                        </div>
                        <div style={{ color: 'white', fontSize: '1.8rem', fontWeight: 'bold' }}>
                            {signal.timer}s
                        </div>
                        <div style={{ color: '#9ca3af', fontSize: '0.875rem', marginTop: '4px' }}>
                            Queue: {signal.queue} cars
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}