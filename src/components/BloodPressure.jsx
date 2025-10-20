import React from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const BloodPressure = ({ data }) => {
    if (!Array.isArray(data) || data.length === 0) {
        return <p>No blood pressure data available to display.</p>;
    }

    const chartData = {
        labels: data.map(d => d.year),
        data: data.map(d => d.systolic), // and diastolic
        datasets: [
            {
                label: 'Systolic',
                data: data.map(d => d.systolic),
                borderColor: 'rgba(255,99,132,1)',
                backgroundColor: 'rgba(255,99,132,0.2)',
                fill: false,
                tension: 0.3,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
            {
                label: 'Diastolic',
                data: data.map(d => d.diastolic),
                borderColor: 'rgba(54,162,235,1)',
                backgroundColor: 'rgba(54,162,235,0.2)',
                fill: false,
                tension: 0.3,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            tooltip: {
                mode: 'index',
                intersect: false,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'mmHg',
                },
            },
            x: {
                title: {
                    display: true,
                    text: 'Year',
                },
            },
        },
    };

    return <Line data={chartData} options={options} />;
};

export default BloodPressure;