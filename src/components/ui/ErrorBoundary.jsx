import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('[ErrorBoundary]', error)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback
      return (
        <div
          className="container-editorial py-8 rule-t rule-b"
          role="alert"
        >
          <p className="text-[13px] uppercase tracking-[0.14em] text-accent mb-1">
            Render Notice
          </p>
          <p className="text-[16px] text-ink mb-2">
            {this.props.label || 'This section encountered an unexpected issue.'}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="btn-outline-editorial"
          >
            Try Again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
