import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Challenge } from '../db/database';
import { QuizConfig } from '../utils/quizLogic';
import {
  getTodayChallenge,
  getCurrentWeekChallenge,
  getCompletedChallenges,
  getChallengeStats
} from '../utils/challengeLogic';
import ChallengeCard from '../components/ChallengeCard';

const ChallengesPage: React.FC = () => {
  const navigate = useNavigate();
  const [dailyChallenge, setDailyChallenge] = useState<Challenge | null>(null);
  const [weeklyChallenge, setWeeklyChallenge] = useState<Challenge | null>(null);
  const [completedChallenges, setCompletedChallenges] = useState<Challenge[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChallenges();
  }, []);

  const loadChallenges = async () => {
    setLoading(true);
    try {
      const [daily, weekly, completed, challengeStats] = await Promise.all([
        getTodayChallenge(),
        getCurrentWeekChallenge(),
        getCompletedChallenges(),
        getChallengeStats()
      ]);

      setDailyChallenge(daily);
      setWeeklyChallenge(weekly);
      setCompletedChallenges(completed.slice(0, 10)); // Nur die letzten 10
      setStats(challengeStats);
    } catch (error) {
      console.error('Fehler beim Laden der Challenges:', error);
    } finally {
      setLoading(false);
    }
  };

  const startChallengeQuiz = async (challenge: Challenge, cheatMode = false) => {
    // Starte Quiz DIREKT mit Challenge-Parametern
    const config: QuizConfig = {
      mode: 'exam', // Challenges immer im Exam-Mode
      difficulty: challenge.requirements.difficulty || 'mixed',
      numberOfQuestions: challenge.requirements.questionCount,
      categories: challenge.requirements.categories || [],
      challengeId: challenge.id,
      cheatMode // Cheat-Mode übernehmen
    };
    
    // Navigiere direkt zur aktiven Quiz-Seite mit Config
    navigate('/quiz/active', { state: config });
  };

  if (loading) {
    return (
      <div className="container py-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Lädt...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">
            <i className="bi bi-trophy me-2" style={{ color: 'var(--typo3-orange)' }}></i>
            Challenges
          </h1>
          <p className="text-muted mb-0">
            Tägliche und wöchentliche Herausforderungen meistern
          </p>
        </div>
      </div>

      {/* Statistiken */}
      {stats && (
        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <div className="card bg-light">
              <div className="card-body text-center py-3">
                <div className="fs-3 fw-bold text-primary">{stats.completedChallenges}</div>
                <div className="small text-muted">Abgeschlossen</div>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card bg-light">
              <div className="card-body text-center py-3">
                <div className="fs-3 fw-bold" style={{ color: 'var(--typo3-orange)' }}>
                  {stats.dailyCompleted}
                </div>
                <div className="small text-muted">Tägliche</div>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card bg-light">
              <div className="card-body text-center py-3">
                <div className="fs-3 fw-bold text-success">{stats.weeklyCompleted}</div>
                <div className="small text-muted">Wöchentliche</div>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card bg-light">
              <div className="card-body text-center py-3">
                <div className="fs-3 fw-bold text-warning">{stats.totalXPEarned}</div>
                <div className="small text-muted">XP verdient</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Aktive Challenges */}
      <div className="mb-4">
        <h3 className="mb-3">
          <i className="bi bi-lightning-charge me-2"></i>
          Aktive Challenges
        </h3>
        <div className="row g-3">
          {dailyChallenge && (
            <div className="col-12 col-lg-6">
              <ChallengeCard
                challenge={dailyChallenge}
                onStart={(cheatMode) => startChallengeQuiz(dailyChallenge, cheatMode)}
              />
            </div>
          )}
          {weeklyChallenge && (
            <div className="col-12 col-lg-6">
              <ChallengeCard
                challenge={weeklyChallenge}
                onStart={(cheatMode) => startChallengeQuiz(weeklyChallenge, cheatMode)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Abgeschlossene Challenges */}
      {completedChallenges.length > 0 && (
        <div>
          <h3 className="mb-3">
            <i className="bi bi-check-circle me-2"></i>
            Abgeschlossene Challenges
          </h3>
          <div className="row g-3">
            {completedChallenges.map((challenge) => (
              <div key={challenge.id} className="col-12 col-md-6 col-lg-4">
                <ChallengeCard challenge={challenge} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="alert alert-info mt-4">
        <h5 className="alert-heading">
          <i className="bi bi-info-circle me-2"></i>
          Über Challenges
        </h5>
        <p className="mb-2">
          Challenges sind zeitlich begrenzte Aufgaben, die zusätzliche XP und besondere Titel bringen.
        </p>
        <ul className="mb-0 small">
          <li><strong>Tägliche Challenges</strong> wechseln jeden Tag um Mitternacht</li>
          <li><strong>Wöchentliche Challenges</strong> wechseln jeden Montag</li>
          <li>Abgeschlossene Challenges bringen <strong>Bonus-XP</strong> und manchmal <strong>spezielle Titel</strong></li>
          <li>Challenges können nur während ihrer aktiven Zeit abgeschlossen werden</li>
        </ul>
      </div>
    </div>
  );
};

export default ChallengesPage;
