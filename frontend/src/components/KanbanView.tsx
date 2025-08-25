import React, { useState } from 'react';
import KanbanBoard from './KanbanBoard';
import { Button } from 'react-bootstrap';

// Mock de 4 etapas y candidatos
const mockKanban = async () => {
    return {
        positionName: 'Senior Backend Engineer Position',
        steps: [
            {
                stepId: 1,
                stepName: 'Llamada telefónica',
                candidates: [
                    { applicationId: 101, fullName: 'John Doe', averageScore: 3 },
                    { applicationId: 102, fullName: 'Alice Johnson', averageScore: 3 }
                ]
            },
            {
                stepId: 2,
                stepName: 'Entrevista técnica',
                candidates: [
                    { applicationId: 103, fullName: 'Jane Smith', averageScore: 2 }
                ]
            },
            {
                stepId: 3,
                stepName: 'Entrevista cultural',
                candidates: [
                    { applicationId: 104, fullName: 'Bob Brown', averageScore: 2 }
                ]
            },
            {
                stepId: 4,
                stepName: 'Entrevista manager',
                candidates: [
                    { applicationId: 105, fullName: 'Eva White', averageScore: 5 }
                ]
            }
        ]
    };
};

const mockMoveCandidate = async (applicationId: number, stepId: number) => {
    return true;
};

const KanbanView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [positionId] = useState(1); // Mock id
    return (
        <div style={{ background: '#d3d3d3', minHeight: '100vh', padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ marginBottom: '32px' }}>Senior Backend Engineer Position</h2>
                <Button variant="secondary" onClick={onBack}>Volver</Button>
            </div>
            <KanbanBoard
                positionId={positionId}
                fetchKanban={mockKanban}
                moveCandidate={mockMoveCandidate}
            />
        </div>
    );
};

export default KanbanView;
