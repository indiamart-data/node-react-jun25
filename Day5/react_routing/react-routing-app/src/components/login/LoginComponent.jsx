import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Form, Button } from 'react-bootstrap';
import authenticatorApi from '../../services/authenticator-api';

const LoginComponent = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [message, setMessage] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors, isValid }
    } = useForm({
        mode: 'onChange', // Validate on change for real-time feedback
        defaultValues: {
            username: '',
            password: ''
        }
    });

    const onSubmit = async (data) => {
        try {
            await authenticatorApi.login(data.username, data.password);
            const { from } = location.state || { from: { pathname: "/" } };
            navigate(from);
        } catch (eMsg) {
            setMessage(eMsg);
        }
    }

    return (
        <div className='row'>
            <h1 className="text-primary text-center">Login Component</h1>
            {message && (
                <h4 className="alert alert-danger">{message}</h4>
            )}

            <div className="col-sm-6 offset-sm-3">
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Form.Group controlId="username" className="mb-3">
                        <Form.Label>Username</Form.Label>
                        <Form.Control type="text" placeholder="Enter username"
                            {...register('username', {
                                required: 'Username is required',
                                minLength: {
                                    value: 6,
                                    message: 'Username must be at least 6 characters'
                                }
                            })}
                            isInvalid={!!errors.username}
                        />
                        {errors.username && (
                            <Form.Control.Feedback type="invalid">
                                {errors.username.message}
                            </Form.Control.Feedback>
                        )}
                    </Form.Group>

                    <Form.Group controlId="password" className='mb-3'>
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Enter password"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters'
                                }
                            })}
                            isInvalid={!!errors.password}
                        />
                        {errors.password && (
                            <Form.Control.Feedback type="invalid">
                                {errors.password.message}
                            </Form.Control.Feedback>
                        )}
                    </Form.Group>

                    <Button
                        variant="primary"
                        type="submit"
                        disabled={!isValid}
                        style={!isValid ? { cursor: 'not-allowed', pointerEvents: 'all' } : {}}
                    >
                        Login
                    </Button>
                </Form>
            </div>
        </div>
    );
};

export default LoginComponent;