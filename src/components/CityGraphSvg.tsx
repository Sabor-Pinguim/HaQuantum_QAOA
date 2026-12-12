import { CITIES, EDGES, type RouteEdge } from '../data/problemData';
import type { Lang } from '../i18n/translations';

interface CityGraphSvgProps {
  lang: Lang;
  activeRoute?: number[];
  routeTone?: 'green' | 'fast';
  selectedEdge?: RouteEdge | null;
  onSelectEdge?: (edge: RouteEdge) => void;
  interactive?: boolean;
  compact?: boolean;
}

function isEdgeInRoute(edge: RouteEdge, route?: number[]): boolean {
  if (!route || route.length < 2) return false;
  for (let i = 0; i < route.length; i++) {
    const a = route[i];
    const b = route[(i + 1) % route.length];
    if ((a === edge.from && b === edge.to) || (a === edge.to && b === edge.from)) {
      return true;
    }
  }
  return false;
}

export function CityGraphSvg({
  lang,
  activeRoute,
  routeTone = 'green',
  selectedEdge,
  onSelectEdge,
  interactive = false,
  compact = false,
}: CityGraphSvgProps) {
  const routeStroke = routeTone === 'green' ? 'var(--accent-emerald)' : 'var(--accent-cyan)';

  return (
    <svg
      viewBox="0 0 530 310"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        maxHeight: compact ? '250px' : '320px',
      }}
      role="img"
      aria-label="4-location urban delivery graph"
    >
      <defs>
        <filter id="glowNode" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Edges */}
      {EDGES.map((edge) => {
        const from = CITIES[edge.from];
        const to = CITIES[edge.to];
        const midX = (from.x + to.x) / 2;
        const midY = (from.y + to.y) / 2;

        // Slight offset for crossing diagonals (0-2 and 1-3)
        const isHorizontalDiag = edge.from === 0 && edge.to === 2;
        const isVerticalDiag = edge.from === 1 && edge.to === 3;
        const labelX = isHorizontalDiag ? midX - 48 : isVerticalDiag ? midX + 42 : midX;
        const labelY = isHorizontalDiag ? midY - 12 : isVerticalDiag ? midY - 22 : midY;

        const inRoute = isEdgeInRoute(edge, activeRoute);
        const isSelected =
          selectedEdge &&
          ((selectedEdge.from === edge.from && selectedEdge.to === edge.to) ||
            (selectedEdge.from === edge.to && selectedEdge.to === edge.from));

        let stroke = 'var(--border-strong)';
        let strokeWidth = 2;
        let opacity = activeRoute ? 0.25 : 0.72;

        if (edge.isAsymmetricHighlight && !activeRoute) {
          stroke = 'var(--accent-amber)';
          strokeWidth = 3;
          opacity = 0.95;
        }
        if (isSelected) {
          stroke = 'var(--accent-cyan)';
          strokeWidth = 4;
          opacity = 1;
        }
        if (inRoute) {
          stroke = routeStroke;
          strokeWidth = 4;
          opacity = 1;
        }

        return (
          <g
            key={`${edge.from}-${edge.to}`}
            style={{ cursor: interactive ? 'pointer' : 'default' }}
            onMouseEnter={() => interactive && onSelectEdge?.(edge)}
            onClick={() => interactive && onSelectEdge?.(edge)}
          >
            {/* Invisible hit target for easy hover/click */}
            {interactive && (
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="transparent"
                strokeWidth={22}
              />
            )}

            <line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeOpacity={opacity}
              strokeLinecap="round"
            />

            {inRoute && (
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#ffffff"
                strokeOpacity={0.55}
                strokeWidth={2}
                className="route-flow"
                strokeLinecap="round"
              />
            )}

            {/* Edge cost pill */}
            {!compact && (
              <g transform={`translate(${labelX}, ${labelY})`}>
                <rect
                  x={-44}
                  y={-13}
                  width={88}
                  height={26}
                  rx={8}
                  fill="var(--bg-elevated)"
                  stroke={isSelected || inRoute ? stroke : 'var(--border-subtle)'}
                  strokeWidth={isSelected || inRoute ? 1.5 : 1}
                  opacity={activeRoute && !inRoute ? 0.35 : 0.96}
                />
                <text
                  x={0}
                  y={4}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={600}
                  fill={
                    edge.isAsymmetricHighlight && !activeRoute
                      ? 'var(--accent-amber)'
                      : 'var(--text-primary)'
                  }
                  opacity={activeRoute && !inRoute ? 0.45 : 1}
                >
                  {edge.time}m · {edge.co2}kg
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {CITIES.map((city) => {
        const stepIdx = activeRoute ? activeRoute.indexOf(city.id) : -1;
        const fill = city.isHub ? 'var(--accent-emerald)' : 'var(--bg-elevated)';
        const stroke = city.isHub
          ? 'var(--accent-emerald)'
          : activeRoute
          ? routeStroke
          : 'var(--accent-cyan)';

        return (
          <g key={city.id} transform={`translate(${city.x}, ${city.y})`}>
            <circle
              r={city.isHub ? 28 : 24}
              fill={fill}
              stroke={stroke}
              strokeWidth={2.5}
              filter={city.isHub ? 'url(#glowNode)' : undefined}
            />
            <text
              y={4}
              textAnchor="middle"
              fontSize={city.isHub ? '12' : '12.5'}
              fontFamily="Space Grotesk, sans-serif"
              fontWeight={700}
              fill={city.isHub ? '#041019' : 'var(--text-primary)'}
            >
              {city.shortLabel}
            </text>
            <text
              y={city.id === 1 ? -34 : city.id === 3 ? 42 : 44}
              textAnchor="middle"
              fontSize="12"
              fontFamily="Inter, sans-serif"
              fontWeight={600}
              fill="var(--text-secondary)"
            >
              {lang === 'pt' ? city.labelPt : city.labelEn}
            </text>

            {stepIdx >= 0 && (
              <g transform="translate(20, -20)">
                <circle r={11} fill={routeStroke} />
                <text
                  y={3.5}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={700}
                  fill="#041019"
                >
                  t{stepIdx}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
