import React, { useState } from 'react';

function TestAPI() {
    const [status, setStatus] = useState('Testing...');
    const [error, setError] = useState('');

    React.useEffect(() => {
        const testBackend = async () => {
            try {
                console.log('Testing backend connection...');
                const response = await fetch('http://localhost:5000/api/health');
                console.log('Response status:', response.status);
                const data = await response.json();
                console.log('Response data:', data);
                setStatus('✓ Backend is connected! ' + JSON.stringify(data));
                setError('');
            } catch (err) {
                console.error('Error:', err);
                setError('✗ Backend connection failed: ' + err.message);
                setStatus('Failed');
            }
        };

        testBackend();
    }, []);

    return (
        <div style={{ padding: '20px', backgroundColor: '#f0f0f0', margin: '20px', borderRadius: '4px' }}>
            <h3>Backend Connection Status</h3>
            <p><strong>Status:</strong> {status}</p>
            {error && <p style={{ color: 'red' }}><strong>Error:</strong> {error}</p>}
            <p>Check browser console for more details</p>
        </div>
    );
}

export default TestAPI;
