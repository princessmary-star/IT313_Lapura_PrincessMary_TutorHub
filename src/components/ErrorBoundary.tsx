import { Component, type ReactNode } from 'react';
import { StatusView } from '@/components/StatusView';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('ErrorBoundary caught:', error);
  }

  reset = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) {
      return <StatusView message="Something broke. Please try again." onRetry={this.reset} />;
    }
    return this.props.children;
  }
}