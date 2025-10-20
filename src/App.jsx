import React, { useEffect, useState } from 'react';
import { fetchPatients } from './api';
import PatientCard from './components/PatientCard';
import BloodPressure from './components/BloodPressure';
import testData from './testData.json';

const App = () => {
    const [patient, setPatient] = useState(null);
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchPatients();
                processData(data);
            } catch (err) {
                console.error('API failed, using fallback data:', err);
                setError('Live data unavailable. Showing fallback data.');
                processData(testData);
            } finally {
                setLoading(false);
            }
        };

        const processData = (data) => {
            const jessica = data.find(p => p.name?.toLowerCase() === 'jessica taylor');
            if (!jessica) {
                setError('Jessica Taylor not found in data.');
                return;
            }

            setPatient(jessica);

            const bpHistory = jessica.diagnosis_history?.map(entry => {
                const systolic = entry.blood_pressure?.systolic?.value;
                const diastolic = entry.blood_pressure?.diastolic?.value;
                const year = entry.year;
                if (typeof systolic === 'number' && typeof diastolic === 'number') {
                    return { year, systolic, diastolic };
                }
                return null;
            }).filter(Boolean);

            setChartData(bpHistory);
        };

        loadData();
    }, []);

    if (loading) return <p>Loading patient data...</p>;

    return (
        <div>
            <h1>Patient Dashboard</h1>
            {error && <p className="error">{error}</p>}
            {patient && <PatientCard patient={patient} />}
            {chartData.length > 0 ? (
                <BloodPressure data={chartData} />
            ) : (
                <p>No blood pressure data available.</p>
            )}
        </div>
    );
};

export default App;


    //useEffect(() => {

        //const loadData = async () => {

            //try {

                //const data = await fetchPatients();

                //const jessica = data.find(p => p.name === 'Jessica Taylor');

                //if (!jessica) {

                    //setError('Jessica Taylor not found in patient data.');

                //} else {

                    //setPatient(jessica);

                    //if (jessica.bloodPressure) {

                        //setChartData(jessica?.bloodPressure || []);

                    //}

                //}

            //} catch (err) {

                //setError('Failed to load patient data. Please try again later.');

            //} finally {

                //setLoading(false);


            //}

        //};



        //loadData();

    //}, []);
