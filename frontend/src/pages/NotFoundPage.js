import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Button, Card } from 'react-bootstrap';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

const NotFoundPage = () => {
  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <Card className="text-center p-4 shadow" style={{ maxWidth: '500px', width: '100%' }}>
        <div className="text-danger mb-3">
          <FaExclamationTriangle size={64} />
        </div>
        <h1 className="display-4">404</h1>
        <h2 className="mb-4">Page Not Found</h2>
        <p className="lead">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-4">
          <Button as={Link} to="/" variant="primary" size="lg">
            <FaHome className="me-2" />
            Go to Homepage
          </Button>
        </div>
      </Card>
    </Container>
  );
};

export default NotFoundPage;
