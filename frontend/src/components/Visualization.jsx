import React, { useEffect, useState } from 'react';
import { fetchVisualizationData } from '../utils/api';

const Visualization = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getData = async () => {
            try {
                const result = await fetchVisualizationData();
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h2>Application Data Visualization</h2>
            {/* Visualization logic goes here, e.g., charts or graphs */}
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
    );
};

export default Visualization;