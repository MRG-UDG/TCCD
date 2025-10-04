import { Card, Badge, ProgressBar } from 'react-bootstrap';
import { CategoryMastery } from '../db/database';
import {
  getMasteryLabel,
  getMasteryStars,
  getTrendColor,
  getTrendIcon,
  getTrendDescription,
  getNextLevelProgress
} from '../utils/categoryMastery';

interface CategoryMasteryCardProps {
  mastery: CategoryMastery;
}

export function CategoryMasteryCard({ mastery }: CategoryMasteryCardProps) {
  const nextLevelInfo = getNextLevelProgress(mastery);
  const masteryLabel = getMasteryLabel(mastery.masteryLevel);
  const masteryStars = getMasteryStars(mastery.masteryLevel);
  const trendColor = getTrendColor(mastery.trend);
  const trendIcon = getTrendIcon(mastery.trend);
  const trendDesc = getTrendDescription(mastery.trend);

  // Farbe basierend auf Mastery Level
  const getBorderColor = (level: number): string => {
    if (level === 5) return 'orange';    // Meisterlich - TYPO3 Orange
    if (level === 4) return 'success';   // Sehr gut - Grün
    if (level === 3) return 'info';      // Sicher - Blau
    if (level === 2) return 'warning';   // In Übung - Gelb
    return 'secondary';                  // Grundlagen - Petrol/Grau
  };

  const borderColor = getBorderColor(mastery.masteryLevel);

  return (
    <Card className={`h-100 border-${borderColor}`}>
      <Card.Body>
        {/* Header: Kategorie Name & Sterne */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="flex-grow-1">
            <h6 className="mb-1">{mastery.category}</h6>
            <div className="d-flex align-items-center gap-2">
              <span style={{ fontSize: '1.2rem' }} title={masteryLabel}>
                {masteryStars || '☆'}
              </span>
              <Badge bg={borderColor} className="text-white">
                {masteryLabel}
              </Badge>
            </div>
          </div>
          
          {/* Trend Badge */}
          {mastery.questionsAnswered > 0 && (
            <Badge 
              bg={trendColor}
              className="text-white"
              title={trendDesc}
            >
              {trendIcon}
            </Badge>
          )}
        </div>

        {/* Stats */}
        <div className="mb-3">
          <div className="d-flex justify-content-between text-muted small mb-1">
            <span>Beantwortete Fragen</span>
            <strong>{mastery.questionsAnswered}</strong>
          </div>
          <div className="d-flex justify-content-between text-muted small mb-1">
            <span>Erfolgsrate</span>
            <strong>{mastery.successRate.toFixed(1)}%</strong>
          </div>
          {mastery.questionsAnswered >= 10 && (
            <div className="d-flex justify-content-between text-muted small">
              <span>Aktuelle Form</span>
              <strong 
                className={
                  mastery.recentPerformance > mastery.successRate 
                    ? 'text-success' 
                    : mastery.recentPerformance < mastery.successRate 
                      ? 'text-danger' 
                      : ''
                }
              >
                {mastery.recentPerformance.toFixed(1)}%
              </strong>
            </div>
          )}
        </div>

        {/* Fortschritt zum nächsten Level */}
        {nextLevelInfo && (
          <div className="mt-3 pt-3 border-top">
            <div className="d-flex justify-content-between small text-muted mb-2">
              <span>Fortschritt zu {getMasteryLabel(nextLevelInfo.nextLevel)}</span>
              <span>{Math.round(nextLevelInfo.progressPercentage)}%</span>
            </div>
            <ProgressBar 
              now={nextLevelInfo.progressPercentage} 
              variant={borderColor}
              style={{ height: '6px' }}
            />
            <div className="small text-muted mt-1">
              {nextLevelInfo.questionsNeeded > 0 && (
                <div>
                  Noch {nextLevelInfo.questionsNeeded} Fragen
                </div>
              )}
              {nextLevelInfo.successRateNeeded > 0 && (
                <div>
                  +{nextLevelInfo.successRateNeeded.toFixed(1)}% Erfolgsrate
                </div>
              )}
            </div>
          </div>
        )}

        {/* Meisterlich Badge */}
        {mastery.masteryLevel === 5 && (
          <div className="mt-3 pt-3 border-top text-center">
            <Badge bg="success" className="px-3 py-2">
              🏆 MEISTERLICH ERREICHT 🏆
            </Badge>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
