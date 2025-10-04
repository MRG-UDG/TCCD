import { Container, Row, Col, Card, Badge, ProgressBar } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { Achievement } from '../db/database';
import { getAllAchievements, getUserProgress } from '../utils/achievementLogic';
import { AchievementBadge } from '../components/AchievementBadge';

type FilterCategory = 'all' | Achievement['category'];
type FilterStatus = 'all' | 'unlocked' | 'locked';

export function AchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('all');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [userProgress, setUserProgress] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const allAchievements = await getAllAchievements();
    setAchievements(allAchievements);
    
    const progress = await getUserProgress();
    setUserProgress(progress);
  };

  // Filter Achievements
  const filteredAchievements = achievements.filter(achievement => {
    if (filterCategory !== 'all' && achievement.category !== filterCategory) {
      return false;
    }
    
    if (filterStatus === 'unlocked' && !achievement.unlockedAt) {
      return false;
    }
    
    if (filterStatus === 'locked' && achievement.unlockedAt) {
      return false;
    }
    
    return true;
  });

  // Stats
  const totalAchievements = achievements.length;
  const unlockedCount = achievements.filter(a => a.unlockedAt).length;
  const completionPercentage = (unlockedCount / totalAchievements) * 100;

  // Gruppiere nach Kategorie
  const categorizedAchievements = new Map<Achievement['category'], Achievement[]>();
  filteredAchievements.forEach(achievement => {
    if (!categorizedAchievements.has(achievement.category)) {
      categorizedAchievements.set(achievement.category, []);
    }
    categorizedAchievements.get(achievement.category)!.push(achievement);
  });

  // Kategorie-Namen
  const categoryNames: Record<Achievement['category'], string> = {
    streak: 'Streak',
    quantity: 'Quantität',
    quality: 'Qualität',
    category: 'Kategorien',
    speed: 'Geschwindigkeit',
    endurance: 'Ausdauer',
    comeback: 'Comeback'
  };

  // Kategorie-Icons
  const categoryIcons: Record<Achievement['category'], string> = {
    streak: '🔥',
    quantity: '📊',
    quality: '⭐',
    category: '📚',
    speed: '⚡',
    endurance: '🏃',
    comeback: '🔥'
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>🏆 Trophäen</h2>
          <p style={{ opacity: 0.7 }}>Sammle Erfolge und verfolge deinen Lernfortschritt</p>
        </Col>
      </Row>

      {/* Gesamt-Fortschritt */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <Row className="align-items-center">
                <Col md={8}>
                  <h5 className="mb-3">Dein Fortschritt</h5>
                  <ProgressBar 
                    now={completionPercentage} 
                    label={`${unlockedCount} / ${totalAchievements}`}
                    style={{ height: '30px', fontSize: '1rem' }}
                  />
                  <div className="d-flex justify-content-between mt-2">
                    <small style={{ opacity: 0.7 }}>
                      {unlockedCount} freigeschaltet
                    </small>
                    <small style={{ opacity: 0.7 }}>
                      {completionPercentage.toFixed(1)}% abgeschlossen
                    </small>
                  </div>
                </Col>
                <Col md={4} className="text-center">
                  <div className="mb-2">
                    <h3 className="mb-0">{userProgress?.currentStreak || 0}&nbsp;🔥</h3>
                    <small style={{ opacity: 0.7 }}>Aktueller Streak</small>
                  </div>
                  <div>
                    <h3 className="mb-0">{userProgress?.longestStreak || 0}&nbsp;👑</h3>
                    <small style={{ opacity: 0.7 }}>Längster Streak</small>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Filter */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <Row>
                <Col md={6} className="mb-3 mb-md-0">
                  <strong className="d-block mb-2">Kategorie</strong>
                  <div className="d-flex flex-wrap gap-2">
                    <button
                      className={`btn btn-sm ${filterCategory === 'all' ? 'btn-primary' : 'btn-outline-secondary'}`}
                      onClick={() => setFilterCategory('all')}
                    >
                      Alle
                    </button>
                    {(['streak', 'quantity', 'quality', 'category', 'speed', 'endurance', 'comeback'] as Achievement['category'][]).map(cat => (
                      <button
                        key={cat}
                        className={`btn btn-sm ${filterCategory === cat ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => setFilterCategory(cat)}
                      >
                        {categoryIcons[cat]} {categoryNames[cat]}
                      </button>
                    ))}
                  </div>
                </Col>
                <Col md={6}>
                  <strong className="d-block mb-2">Status</strong>
                  <div className="d-flex flex-wrap gap-2">
                    <button
                      className={`btn btn-sm ${filterStatus === 'all' ? 'btn-primary' : 'btn-outline-secondary'}`}
                      onClick={() => setFilterStatus('all')}
                    >
                      Alle
                    </button>
                    <button
                      className={`btn btn-sm ${filterStatus === 'unlocked' ? 'btn-primary' : 'btn-outline-secondary'}`}
                      onClick={() => setFilterStatus('unlocked')}
                    >
                      Freigeschaltet
                    </button>
                    <button
                      className={`btn btn-sm ${filterStatus === 'locked' ? 'btn-primary' : 'btn-outline-secondary'}`}
                      onClick={() => setFilterStatus('locked')}
                    >
                      Gesperrt
                    </button>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Achievement Grid - gruppiert nach Kategorie */}
      {Array.from(categorizedAchievements.entries()).map(([category, categoryAchievements]) => {
        const categoryUnlocked = categoryAchievements.filter(a => a.unlockedAt).length;
        const categoryTotal = categoryAchievements.length;
        
        return (
          <div key={category} className="mb-4">
            <Row className="mb-3">
              <Col>
                <div className="d-flex justify-content-between align-items-center">
                  <h4 className="mb-0">
                    {categoryIcons[category]} {categoryNames[category]}
                  </h4>
                  <Badge bg="secondary">
                    {categoryUnlocked} / {categoryTotal}
                  </Badge>
                </div>
              </Col>
            </Row>
            <Row className="g-3">
              {categoryAchievements.map(achievement => (
                <Col key={achievement.id} xs={12} sm={6} md={4} lg={3}>
                  <AchievementBadge achievement={achievement} size="medium" />
                </Col>
              ))}
            </Row>
          </div>
        );
      })}

      {/* Keine Ergebnisse */}
      {filteredAchievements.length === 0 && (
        <Row>
          <Col>
            <Card>
              <Card.Body className="text-center py-5">
                <h5 style={{ opacity: 0.7 }}>Keine Trophäen gefunden</h5>
                <p style={{ opacity: 0.7 }} className="mb-0">
                  Ändere deine Filtereinstellungen, um mehr zu sehen.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}
