import React from 'react';

const PatientCard = ({ patient }) => {
    return (
        <div className="patient-card">
            <img src={patient.profile_picture} alt={patient.name} width="100" />
            <h2>{patient.name}</h2>
            <p>Age: {patient.age}</p>
            <p>Gender: {patient.gender}</p>
            <p>Date of Birth: {patient.date_of_birth}</p>
            <p>Phone: {patient.phone_number}</p>
            <p>Emergency Contact: {patient.emergency_contact}</p>
            <p>Insurance: {patient.insurance_type}</p>
            <h3>Diagnosis</h3>
            <ul>
                {patient.diagnostic_list.map((d, i) => (
                    <li key={i}>
                        <strong>{d.name}</strong>: {d.description} ({d.status})
                    </li>
                ))}
            </ul>
            <h3>Lab Results</h3>
            <ul>
                {patient.lab_results.map((r, i) => (
                    <li key={i}>{r}</li>
                ))}
            </ul>
        </div>
    );
};

export default PatientCard;