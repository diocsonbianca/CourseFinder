import React from 'react';
import { Alert, Button } from 'react-bootstrap';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error,
      errorInfo
    });
    // Log to error reporting service here if needed
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 text-center">
          <Alert variant="danger">
            <Alert.Heading>Something went wrong</Alert.Heading>
            <p>
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <hr />
            <div className="d-flex justify-content-center gap-2">
              <Button
                variant="outline-danger"
                onClick={() => window.location.reload()}
              >
                Reload Page
              </Button>
              <Button
                variant="danger"
                onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}
              >
                Try Again
              </Button>
            </div>
          </Alert>
          {process.env.NODE_ENV === 'development' && (
            <details className="mt-3 text-start">
              <summary className="text-muted">Error Details</summary>
              <pre className="mt-2 bg-light p-3 rounded">
                {this.state.error?.stack || JSON.stringify(this.state.error, null, 2)}
              </pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}