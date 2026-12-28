import { render, screen } from '@testing-library/react';
import GlassPanel from './GlassPanel';
import TelemetryBadge from './TelemetryBadge';

describe('Mission Control UI primitives', () => {
  it('renders GlassPanel with telemetry header, active rim, and semantic tag', () => {
    const { container } = render(
      <GlassPanel
        as="section"
        code="MSN-01"
        title="AssetMind"
        active
        headerRight={<TelemetryBadge tone="online" pulse>ONLINE</TelemetryBadge>}
      >
        <p>Payload content</p>
      </GlassPanel>,
    );

    const section = container.querySelector('section');
    expect(section).not.toBeNull();
    expect(section).toHaveClass('mc-glass', 'mc-glass-active', 'mc-corners');
    expect(screen.getByText('MSN-01')).toBeInTheDocument();
    expect(screen.getByText('AssetMind')).toBeInTheDocument();
    expect(screen.getByText('ONLINE')).toBeInTheDocument();
    expect(screen.getByText('Payload content')).toBeInTheDocument();
  });

  it('omits the header strip when no code, title, or headerRight is passed', () => {
    const { container } = render(
      <GlassPanel corners={false}>
        <span>Body only</span>
      </GlassPanel>,
    );

    expect(container.querySelector('.mc-corners')).toBeNull();
    expect(screen.getByText('Body only')).toBeInTheDocument();
  });
});
