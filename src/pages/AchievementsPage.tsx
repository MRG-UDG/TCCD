import { Container, Row, Col, Card, Nav, Badge, ProgressBar } from 'react-bootstrap';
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
          <p className="text-muted">Sammle Erfolge und verfolge deinen Lernfortschritt</p>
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
                    <small className="text-muted">
                      {unlockedCount} freigeschaltet
                    </small>
                    <small className="text-muted">
                      {completionPercentage.toFixed(1)}% abgeschlossen
                    </small>
                  </div>
                </Col>
                <Col md={4} className="text-center">
                  <div className="mb-2">
                    <h3 className="mb-0">{userProgress?.currentStreak || 0}🔥</h3>
                    <small className="text-muted">Aktueller Streak</small>
                  </div>
                  <div>
                    <h3 className="mb-0">{userProgress?.longestStreak || 0}👑</h3>
                    <small className="text-muted">Längster Streak</small>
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
                  <Nav variant="pills" className="flex-wrap">
                    <Nav.Item>
                      <Nav.Link 
                        active={filterCategory === 'all'}
                        onClick={() => setFilterCategory('all')}
                        className="py-1 px-2 me-1 mb-1"
                      >
                        Alle
                      </Nav.Link>
                    </Nav.Item>
                    {(['streak', 'quantity', 'quality', 'category', 'speed', 'endurance', 'comeback'] as Achievement['category'][]).map(cat => (
                      <Nav.Item key={cat}>
                        <Nav.Link 
                          active={filterCategory === cat}
                          onClick={() => setFilterCategory(cat)}
                          className="py-1 px-2 me-1 mb-1"
                        >
                          {categoryIcons[cat]} {categoryNames[cat]}
                        </Nav.Link>
                      </Nav.Item>
                    ))}
                  </Nav>
                </Col>
                <Col md={6}>
                  <strong className="d-block mb-2">Status</strong>
                  <Nav variant="pills">
                    <Nav.Item>
                      <Nav.Link 
                        active={filterStatus === 'all'}
                        onClick={() => setFilterStatus('all')}
                        className="py-1 px-3 me-2"
                      >
                        Alle
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link 
                        active={filterStatus === 'unlocked'}
                        onClick={() => setFilterStatus('unlocked')}
                        className="py-1 px-3 me-2"
                      >
                        Freigeschaltet
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link 
                        active={filterStatus === 'locked'}
                        onClick={() => setFilterStatus('locked')}
                        className="py-1 px-3"
                      >
                        Gesperrt
                      </Nav.Link>
                    </Nav.Item>
                  </Nav>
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
                <h5 className="text-muted">Keine Trophäen gefunden</h5>
                <p className="text-muted mb-0">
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
