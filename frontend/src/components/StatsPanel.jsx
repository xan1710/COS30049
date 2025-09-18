import React from 'react';

const StatsPanel = ({ stats }) => {
    return (
        <div className="stats-panel">
            <h2>Application Processing Statistics</h2>
            <ul>
                <li>Total Applications: {stats.totalApplications}</li>
                <li>Valid Applications: {stats.validApplications}</li>
                <li>Spam Applications: {stats.spamApplications}</li>
                <li>Average Processing Time: {stats.averageProcessingTime} seconds</li>
            </ul>
        </div>
    );
};

export default StatsPanel;