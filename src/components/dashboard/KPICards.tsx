// ============================================================
// KPICards - Dashboard KPI Summary Cards
// ============================================================

import { Card, Col, Row } from 'antd';
import {
  Search,
  Users,
  Zap,
  Target,
  FileText,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import type { KPICard } from '../../types';
import styles from './KPICards.module.css';

// ---- Icon Map ----
const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Search,
  Users,
  Zap,
  Target,
  FileText,
  MessageSquare,
};

// ---- Props ----
interface KPICardsProps {
  kpiData: KPICard[];
}

// ---- Format value with commas and decimals ----
function formatValue(value: number | string, suffix?: string): { main: string; suf: string } {
  if (typeof value === 'string') {
    return { main: value, suf: suffix ?? '' };
  }
  // If it has decimals (like percentages), keep one decimal
  if (suffix === '%' || (value % 1 !== 0 && value < 1000)) {
    return { main: value.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }), suf: suffix ?? '' };
  }
  if (suffix === 'ms') {
    return { main: value.toLocaleString('en-US'), suf: 'ms' };
  }
  return { main: value.toLocaleString('en-US'), suf: suffix ?? '' };
}

// ---- Single KPI Card ----
function KPICardItem({ card }: { card: KPICard }) {
  const IconComponent = iconMap[card.icon] ?? Search;
  const isPositiveChange = card.changeType === 'increase';
  const isNegativeChange = card.changeType === 'decrease';
  const { main, suf } = formatValue(card.value, card.suffix);

  // For response time, decrease is good (green). For everything else, increase is good.
  const isGoodChange =
    card.title === 'Avg Response Time' ? isNegativeChange : isPositiveChange;

  const changeClass = isPositiveChange
    ? styles.changeUp
    : isNegativeChange
      ? styles.changeDown
      : styles.changeNeutral;

  // Override color logic for "good" direction
  const changeStyle = isGoodChange
    ? { color: '#52c41a', background: 'rgba(82, 196, 26, 0.08)' }
    : card.changeType === 'neutral'
      ? undefined
      : { color: '#ff4d4f', background: 'rgba(255, 77, 79, 0.08)' };

  // Sparkline data formatted for Recharts
  const sparkData = card.sparklineData.map((v) => ({ value: v }));

  // Sparkline color matches card theme
  const sparkColor = card.color;

  return (
    <Card
      className={styles.kpiCard}
      styles={{
        body: { padding: '20px 20px 16px 24px', position: 'relative' },
      }}
      variant="borderless"
    >
      {/* Gradient left border */}
      <div
        className={styles.gradientBorder}
        style={{
          background: `linear-gradient(180deg, ${card.color}, ${card.color}88)`,
        }}
      />

      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <div className={styles.cardInfo}>
            <div className={styles.cardTitle}>{card.title}</div>
            <div className={styles.cardValue}>
              {card.prefix && <span>{card.prefix}</span>}
              {main}
              {suf && <span className={styles.valueSuffix}>{suf}</span>}
            </div>
          </div>
          <div
            className={styles.iconWrapper}
            style={{ background: `${card.color}14` }}
          >
            <IconComponent size={20} color={card.color} />
          </div>
        </div>

        <div className={styles.changeRow}>
          <span
            className={`${styles.changeIndicator} ${changeClass}`}
            style={changeStyle}
          >
            {isPositiveChange ? (
              <TrendingUp size={14} />
            ) : isNegativeChange ? (
              <TrendingDown size={14} />
            ) : (
              <Minus size={14} />
            )}
            {Math.abs(card.change)}%
          </span>

          <div className={styles.sparklineContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparkData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                <defs>
                  <linearGradient id={`spark-${card.title.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={sparkColor} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={sparkColor} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={sparkColor}
                  strokeWidth={1.5}
                  fill={`url(#spark-${card.title.replace(/\s/g, '')})`}
                  dot={false}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ---- KPI Cards Grid ----
export default function KPICards({ kpiData }: KPICardsProps) {
  return (
    <Row gutter={[16, 16]} className={styles.kpiGrid}>
      {kpiData.map((card) => (
        <Col
          key={card.title}
          xs={24}
          sm={24}
          md={12}
          lg={8}
          xl={4}
          className={styles.kpiCol}
        >
          <KPICardItem card={card} />
        </Col>
      ))}
    </Row>
  );
}
