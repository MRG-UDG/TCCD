import { Card, Row, Col } from 'react-bootstrap';
import { CategoryMastery } from '../db/database';
import { getMasteryLabel } from '../utils/categoryMastery';

interface MasteryOverviewProps {
  masteries: CategoryMastery[];
}

export function MasteryOverview({ masteries }: MasteryOverviewProps) {
  // Gruppiere nach Mastery Level
  const levelCounts = masteries.reduce((acc, m) => {
    acc[m.masteryLevel] = (acc[m.masteryLevel] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  // Berechne Gesamtstatistiken
  const totalQuestions = masteries.reduce((sum, m) => sum + m.questionsAnswered, 0);
  const avgSuccessRate = masteries.length > 0
    ? masteries.reduce((sum, m) => sum + m.successRate, 0) / masteries.length
    : 0;

  // Kategorien mit Trend
  const improving = masteries.filter(m => m.trend === 'improving').length;
  const stable = masteries.filter(m => m.trend === 'stable').length;
  const declining = masteries.filter(m => m.trend === 'declining').length;

  // Beste und schwächste Kategorie
  const sortedBySuccess = [...masteries]
    .filter(m => m.questionsAnswered > 0)
    .sort((a, b) => b.successRate - a.successRate);
  const bestCategory = sortedBySuccess[0];
  const weakestCategory = sortedBySuccess[sortedBySuccess.length - 1];

  const getLevelColor = (level: number): string => {
    if (level === 5) return 'orange';    // Meisterlich - TYPO3 Orange
    if (level === 4) return 'success';   // Sehr gut - Grün
    if (level === 3) return 'info';      // Sicher - Blau
    if (level === 2) return 'warning';   // In Übung - Gelb
    return 'secondary';                  // Grundlagen - Petrol/Grau
  };

  return (
    <Card className="mb-4">
      <Card.Header>
        <h5 className="mb-0">📊 Mastery Übersicht</h5>
      </Card.Header>
      <Card.Body>
        <Row className="g-3">
          {/* Mastery Level Distribution */}
          <Col xs={12} md={6}>
            <Card className="h-100 bg-light">
              <Card.Body>
                <h6 className="mb-3">Mastery Level Verteilung</h6>
                <div className="d-flex flex-column gap-2">
                  {[5, 4, 3, 2, 1, 0].map(level => {
                    const count = levelCounts[level] || 0;
                    if (count === 0 && level === 0) return null;
                    
                    return (
                      <div key={level} className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center gap-2">
                          <span style={{ fontSize: '0.9rem' }}>
                            {'⭐'.repeat(level) || '☆'}
                          </span>
                          <span className={`badge bg-${getLevelColor(level)} text-white`}>
                            {getMasteryLabel(level)}
                          </span>
                        </div>
                        <strong>{count}</strong>
                      </div>
                    );
                  })}
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Gesamt-Statistiken */}
          <Col xs={12} md={6}>
            <Card className="h-100 bg-light">
              <Card.Body>
                <h6 className="mb-3">Gesamt-Statistiken</h6>
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">Kategorien gesamt</span>
                    <strong>{masteries.length}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">Fragen beantwortet</span>
                    <strong>{totalQuestions}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">Ø Erfolgsrate</span>
                    <strong>{avgSuccessRate.toFixed(1)}%</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">Meisterlich-Kategorien</span>
                    <strong className="text-success">{levelCounts[5] || 0}</strong>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Trend-Analyse */}
          <Col xs={12} md={6}>
            <Card className="h-100 bg-light">
              <Card.Body>
                <h6 className="mb-3">Trend-Analyse</h6>
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                      <span>📈</span>
                      <span>Verbesserung</span>
                    </div>
                    <strong className="text-success">{improving}</strong>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                      <span>➡️</span>
                      <span>Stabil</span>
                    </div>
                    <strong className="text-info">{stable}</strong>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                      <span>📉</span>
                      <span>Rückgang</span>
                    </div>
                    <strong className="text-danger">{declining}</strong>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Beste & Schwächste Kategorie */}
          <Col xs={12} md={6}>
            <Card className="h-100 bg-light">
              <Card.Body>
                <h6 className="mb-3">Performance-Highlights</h6>
                <div className="d-flex flex-column gap-2">
                  {bestCategory && (
                    <div>
                      <div className="text-muted small mb-1">🏆 Stärkste Kategorie</div>
                      <div className="d-flex justify-content-between">
                        <span className="fw-bold">{bestCategory.category}</span>
                        <span className="text-success">{bestCategory.successRate.toFixed(1)}%</span>
                      </div>
                    </div>
                  )}
                  {weakestCategory && weakestCategory !== bestCategory && (
                    <div className="mt-2">
                      <div className="text-muted small mb-1">📚 Schwächste Kategorie</div>
                      <div className="d-flex justify-content-between">
                        <span className="fw-bold">{weakestCategory.category}</span>
                        <span className="text-warning">{weakestCategory.successRate.toFixed(1)}%</span>
                      </div>
                    </div>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}
