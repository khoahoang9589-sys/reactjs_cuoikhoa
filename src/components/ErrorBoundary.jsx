import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="container py-5">
          <div className="alert alert-danger" role="alert">
            <h5 className="alert-heading">Đã xảy ra lỗi không mong đợi</h5>
            <p className="mb-3 small text-muted">{this.state.error?.message}</p>
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={this.handleReset}>
              Thử lại
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
