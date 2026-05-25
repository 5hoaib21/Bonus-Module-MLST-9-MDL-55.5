'use client'
// import HeavyChart from '@/components/HeavyChart';

import React, { useState } from 'react';





const Dashboard = () => {
    const [showChart, setShowChart] = useState(false)
    return (
        <div className='p-20'>
            <h2>Dashboard</h2>
            <button onClick={() => setShowChart(true)}>Show Chart</button>
        {
            showChart && <HeavyChart />
        }
        </div>
    );
};

export default Dashboard;