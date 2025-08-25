import { Request, Response } from 'express';
import { getCandidatesByPositionService, getInterviewFlowByPositionService } from '../../application/services/positionService';
// Nuevo endpoint Kanban
export const getKanbanByPosition = async (req, res) => {
    try {
        const positionId = parseInt(req.params.id);
        const interviewFlow = await getInterviewFlowByPositionService(positionId);
        const candidates = await getCandidatesByPositionService(positionId);

        // Agrupar candidatos por paso de entrevista
        const steps = interviewFlow.interviewFlow.interviewSteps;
        const kanban = steps.map(step => ({
            stepId: step.id,
            stepName: step.name,
            candidates: candidates.filter(c => c.currentInterviewStep === step.name)
        }));

        res.status(200).json({
            positionName: interviewFlow.positionName,
            steps: kanban
        });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving kanban', error: error.message });
    }
};

export const getCandidatesByPosition = async (req: Request, res: Response) => {
    try {
        const positionId = parseInt(req.params.id);
        const candidates = await getCandidatesByPositionService(positionId);
        res.status(200).json(candidates);
    } catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: 'Error retrieving candidates', error: error.message });
        } else {
            res.status(500).json({ message: 'Error retrieving candidates', error: String(error) });
        }
    }
};

export const getInterviewFlowByPosition = async (req: Request, res: Response) => {
    try {
        const positionId = parseInt(req.params.id);
        const interviewFlow = await getInterviewFlowByPositionService(positionId);
        res.status(200).json({ interviewFlow });
    } catch (error) {
        if (error instanceof Error) {
            res.status(404).json({ message: 'Position not found', error: error.message });
        } else {
            res.status(500).json({ message: 'Server error', error: String(error) });
        }
    }
};