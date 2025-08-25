import React, { useState } from 'react';
import { Card, Container, Row, Col, Form, Button } from 'react-bootstrap';
import KanbanView from './KanbanView';

// Datos mock de posiciones
const mockPositions = [
    { id: 1, title: 'Senior Backend Engineer', manager: 'John Doe', deadline: '2024-12-31', status: 'Abierto' },
    { id: 2, title: 'Junior Android Engineer', manager: 'Jane Smith', deadline: '2024-11-15', status: 'Contratado' },
    { id: 3, title: 'Product Manager', manager: 'Alex Jones', deadline: '2024-07-31', status: 'Borrador' }
];

// Datos mock para Kanban
const mockKanban = async (positionId: number) => {
    return {
        steps: [
            {
                stepId: 1,
                stepName: 'Entrevista Técnica',
                candidates: [
                    { applicationId: 101, fullName: 'Juan Pérez', averageScore: 4 }
                ]
            },
            {
                stepId: 2,
                stepName: 'Entrevista RRHH',
                candidates: [
                    { applicationId: 102, fullName: 'Ana Gómez', averageScore: 5 }
                ]
            }
        ]
    };
};

const mockMoveCandidate = async (applicationId: number, stepId: number) => {
    return true;
};

const Positions: React.FC = () => {
    const [showKanban, setShowKanban] = useState(false);

    return (
        <Container className="mt-5">
            {!showKanban ? (
                <>
                    <h2 className="text-center mb-4">Posiciones</h2>
                    <Row className="mb-4">
                        <Col md={3}>
                            <Form.Control type="text" placeholder="Buscar por título" />
                        </Col>
                        <Col md={3}>
                            <Form.Control type="date" placeholder="Buscar por fecha" />
                        </Col>
                        <Col md={3}>
                            <Form.Control as="select">
                                <option value="">Estado</option>
                                <option value="open">Abierto</option>
                                <option value="filled">Contratado</option>
                                <option value="closed">Cerrado</option>
                                <option value="draft">Borrador</option>
                            </Form.Control>
                        </Col>
                        <Col md={3}>
                            <Form.Control as="select">
                                <option value="">Manager</option>
                                <option value="john_doe">John Doe</option>
                                <option value="jane_smith">Jane Smith</option>
                                <option value="alex_jones">Alex Jones</option>
                            </Form.Control>
                        </Col>
                    </Row>
                    <Row>
                        {mockPositions.map((position) => (
                            <Col md={4} key={position.id} className="mb-4">
                                <Card className="shadow-sm">
                                    <Card.Body>
                                        <Card.Title>{position.title}</Card.Title>
                                        <Card.Text>
                                            <strong>Manager:</strong> {position.manager}<br />
                                            <strong>Deadline:</strong> {position.deadline}
                                        </Card.Text>
                                        <span className={`badge ${position.status === 'Abierto' ? 'bg-warning' : position.status === 'Contratado' ? 'bg-success' : position.status === 'Borrador' ? 'bg-secondary' : 'bg-warning'} text-white`}>
                                            {position.status}
                                        </span>
                                        <div className="d-flex justify-content-between mt-3">
                                            <Button variant="primary" onClick={() => setShowKanban(true)}>Ver proceso</Button>
                                            <Button variant="secondary">Editar</Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </>
            ) : (
                <KanbanView onBack={() => setShowKanban(false)} />
            )}
        </Container>
    );
};

export default Positions;