import React, { useState } from 'react';
import '../styles/jwt-test.css';

function JWTTest() {
    const [testResults, setTestResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const runTests = async () => {
        setLoading(true);
        const results = [];

        try {
            // Test 1: Check localStorage for token
            const token = localStorage.getItem('token');
            results.push({
                test: '1. Token in localStorage',
                status: token ? '✓ PASS' : '✗ FAIL',
                data: token ? `Token exists: ${token.substring(0, 50)}...` : 'No token found'
            });

            // Test 2: Decode JWT (basic check)
            if (token) {
                try {
                    const parts = token.split('.');
                    if (parts.length === 3) {
                        const payload = JSON.parse(atob(parts[1]));
                        results.push({
                            test: '2. JWT Token Decode',
                            status: '✓ PASS',
                            data: `User ID: ${payload.id}, Email: ${payload.email}, Expires: ${new Date(payload.exp * 1000).toLocaleString()}`
                        });
                    }
                } catch (err) {
                    results.push({
                        test: '2. JWT Token Decode',
                        status: '✗ FAIL',
                        data: err.message
                    });
                }

                // Test 3: Test protected endpoint with token
                try {
                    const response = await fetch('http://localhost:5000/api/auth/me', {
                        method: 'GET',
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        }
                    });

                    if (response.ok) {
                        const user = await response.json();
                        results.push({
                            test: '3. Protected Endpoint (/auth/me)',
                            status: '✓ PASS',
                            data: `User: ${user.name} (${user.email})`
                        });
                    } else {
                        results.push({
                            test: '3. Protected Endpoint (/auth/me)',
                            status: '✗ FAIL',
                            data: `HTTP ${response.status}: ${response.statusText}`
                        });
                    }
                } catch (err) {
                    results.push({
                        test: '3. Protected Endpoint (/auth/me)',
                        status: '✗ FAIL',
                        data: err.message
                    });
                }

                // Test 4: Test invalid token rejection
                try {
                    const response = await fetch('http://localhost:5000/api/auth/me', {
                        method: 'GET',
                        headers: {
                            'Authorization': 'Bearer invalid_token_xyz',
                            'Content-Type': 'application/json'
                        }
                    });

                    if (response.status === 401) {
                        results.push({
                            test: '4. Invalid Token Rejection',
                            status: '✓ PASS',
                            data: 'Server correctly rejected invalid token (401)'
                        });
                    } else {
                        results.push({
                            test: '4. Invalid Token Rejection',
                            status: '✗ FAIL',
                            data: `Expected 401, got ${response.status}`
                        });
                    }
                } catch (err) {
                    results.push({
                        test: '4. Invalid Token Rejection',
                        status: '✗ FAIL',
                        data: err.message
                    });
                }
            } else {
                results.push({
                    test: '2-4. Other Tests',
                    status: '⊘ SKIP',
                    data: 'No token available. Please login first.'
                });
            }

        } catch (err) {
            results.push({
                test: 'Error',
                status: '✗ FAIL',
                data: err.message
            });
        }

        setTestResults(results);
        setLoading(false);
    };

    return (
        <div className="jwt-test-container">
            <div className="jwt-test-card">
                <h1>🔐 JWT Authentication Test</h1>
                
                <button 
                    onClick={runTests} 
                    disabled={loading}
                    className="test-btn"
                >
                    {loading ? 'Testing...' : 'Run JWT Tests'}
                </button>

                {testResults.length > 0 && (
                    <div className="test-results">
                        <h2>Test Results:</h2>
                        <div className="results-list">
                            {testResults.map((result, index) => (
                                <div 
                                    key={index} 
                                    className={`result-item ${
                                        result.status.includes('PASS') 
                                            ? 'pass' 
                                            : result.status.includes('FAIL')
                                            ? 'fail'
                                            : 'skip'
                                    }`}
                                >
                                    <div className="result-header">
                                        <span className="result-test">{result.test}</span>
                                        <span className="result-status">{result.status}</span>
                                    </div>
                                    <div className="result-data">{result.data}</div>
                                </div>
                            ))}
                        </div>

                        <div className="summary">
                            <h3>Summary:</h3>
                            <p>✓ Passed: {testResults.filter(r => r.status.includes('PASS')).length}</p>
                            <p>✗ Failed: {testResults.filter(r => r.status.includes('FAIL')).length}</p>
                            <p>⊘ Skipped: {testResults.filter(r => r.status.includes('SKIP')).length}</p>
                        </div>
                    </div>
                )}

                <div className="instructions">
                    <h3>कैसे काम करे?</h3>
                    <ol>
                        <li>पहले <a href="/register">Sign Up</a> करो या <a href="/login">Login</a> करो</li>
                        <li>यहाँ वापस आओ और "Run JWT Tests" दबाओ</li>
                        <li>सभी tests pass होने चाहिए ✓</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}

export default JWTTest;
