'use client'
// import HeavyChart from '@/components/HeavyChart';

const HeavyChart = dynamic(()=> import('@/components/HeavyChart'),
{
    loading: () => <p>loading...</p>
})
import dynamic from 'next/dynamic';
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