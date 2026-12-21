import React, { useState } from 'react';
import { Form, Button, Card, Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { useI18n } from '../i18n';


interface LoginProps {
    onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const { t } = useI18n();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            const response = await api.post('/api/login', { username, password });
            localStorage.setItem('token', response.data.token);
            onLogin();
            navigate('/home');
        } catch (error) {
            setError(errorMessage(error, t('loginFailed')));
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center" style={{height: '100vh'}}>
            <Row>
                <Col>
                    <Card style={{width: '24rem'}} className="shadow-sm">
                        <Card.Body>
                            <h1 className="text-center text-primary mb-4">{t('welcome')}</h1><hr/>
                            <p className="text-center text-muted">{t('tagline')}</p>
                            <br/>
                            <br/>
                            <p className="mb-3">{t('signInPrompt')}</p>
                            <Form onSubmit={handleLogin}>
                                <Form.Group controlId="username" className="mb-3">
                                    <Form.Control
                                        type="text"
                                        placeholder={t('username')}
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                                <Form.Group controlId="password" className="mb-3">
                                    <Form.Control
                                        type="password"
                                        placeholder={t('password')}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                                {error && <p className="text-danger text-center">{error}</p>}
                                <Button variant="primary" type="submit" className="w-100 mt-3">
                                    {t('login')}
                                </Button>
                                <hr/>
                                <Button
                                    variant="link"
                                    className="w-100 mt-2 text-decoration-none"
                                    onClick={() => navigate('/register')}
                                >
                                    {t('createAccount')}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;