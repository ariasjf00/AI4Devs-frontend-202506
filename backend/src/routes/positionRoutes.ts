import { getCandidatesByPosition, getInterviewFlowByPosition, getKanbanByPosition } from '../presentation/controllers/positionController';


const router = require('express').Router();

router.get('/:id/candidates', getCandidatesByPosition);
router.get('/:id/interviewflow', getInterviewFlowByPosition);
router.get('/:id/kanban', getKanbanByPosition);

export default router;
