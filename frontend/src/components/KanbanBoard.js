import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import './KanbanBoard.css';

// Componente para mostrar círculos verdes según la calificación promedio
const ScoreCircles = ({ score }) => {
  const circles = [];
  for (let i = 0; i < 5; i++) {
    circles.push(
      <span
        key={i}
        className={`score-circle${i < Math.round(score) ? ' filled' : ''}`}
        title={score}
      />
    );
  }
  return <div className="score-circles">{circles}</div>;
};

// Tarjeta de candidato
const CandidateCard = ({ candidate, onDragStart }) => (
  <div className="candidate-card" draggable onDragStart={e => onDragStart(e, candidate)}>
    <div className="candidate-name">{candidate.fullName}</div>
    <ScoreCircles score={candidate.averageScore} />
  </div>
);

// Columna Kanban
const KanbanColumn = ({ step, candidates, onDropCandidate, onDragStart }) => (
  <div className="kanban-column" onDragOver={e => e.preventDefault()} onDrop={e => onDropCandidate(e, step.stepId)}>
    <div className="column-title">{step.stepName}</div>
    <div className="column-candidates">
      {candidates.map(candidate => (
        <CandidateCard key={candidate.applicationId} candidate={candidate} onDragStart={onDragStart} />
      ))}
    </div>
  </div>
);

// Kanban principal
const KanbanBoard = ({ positionId, fetchKanban, moveCandidate }) => {
  const [kanban, setKanban] = useState([]);
  const [draggedCandidate, setDraggedCandidate] = useState(null);

  useEffect(() => {
    fetchKanban(positionId).then(data => setKanban(data.steps));
  }, [positionId, fetchKanban]);

  // Drag & drop con confirmación
  const handleDragStart = (e, candidate) => {
    setDraggedCandidate(candidate);
  };

  const handleDropCandidate = async (e, stepId) => {
    e.preventDefault();
    if (!draggedCandidate) return;
    const confirmMove = window.confirm(`¿Mover a ${draggedCandidate.fullName} a la nueva fase?`);
    if (confirmMove) {
      await moveCandidate(draggedCandidate.applicationId, stepId);
      // Actualizar el estado local del Kanban
      setKanban(prevKanban => {
        // Eliminar candidato de su columna actual
        const newKanban = prevKanban.map(step => ({
          ...step,
          candidates: step.candidates.filter(c => c.applicationId !== draggedCandidate.applicationId)
        }));
        // Agregar candidato a la nueva columna
        const targetStepIndex = newKanban.findIndex(step => step.stepId === stepId);
        if (targetStepIndex !== -1) {
          newKanban[targetStepIndex].candidates = [
            ...newKanban[targetStepIndex].candidates,
            draggedCandidate
          ];
        }
        return newKanban;
      });
    }
    setDraggedCandidate(null);
  };

  return (
    <div className="kanban-board">
      {kanban.map(step => (
        <KanbanColumn
          key={step.stepId}
          step={step}
          candidates={step.candidates}
          onDropCandidate={handleDropCandidate}
          onDragStart={handleDragStart}
        />
      ))}
    </div>
  );
};

KanbanBoard.propTypes = {
  positionId: PropTypes.number.isRequired,
  fetchKanban: PropTypes.func.isRequired,
  moveCandidate: PropTypes.func.isRequired,
};

export default KanbanBoard;
