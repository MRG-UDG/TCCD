import { Card, Alert } from 'react-bootstrap';
import { useEffect, useState } from 'react';

interface TimeTrendData {
  date: string;
  avgTime: number;
  successRate: number;
}

interface TimeTrendChartProps {
  sessions: any[];
}

export function TimeTrendChart({ sessions }: TimeTrendChartProps) {
  const [trendData, setTrendData] = useState<TimeTrendData[]>([]);
  const [improvement, setImprovement] = useState<{ faster: boolean; percent: number } | null>(null);

  useEffect(() => {
    if (sessions.length === 0) return;

    // Filter Sessions mit Zeitdaten
    const withTime = sessions.filter(s => 
      s.completedAt && 
      s.totalTimeSpent && 
      s.averageTimePerQuestion
    );

    if (withTime.length < 2) return;

    // Sortiere nach Datum
    const sorted = [...withTime].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    // Erstelle Trend-Daten (gruppiert nach Woche oder individuell je nach Anzahl)
    const data: TimeTrendData[] = sorted.map(s => ({
      date: new Date(s.date).toLocaleDateString('de-DE', { 
        day: '2-digit', 
        month: '2-digit' 
      }),
      avgTime: s.averageTimePerQuestion,
      successRate: (s.correctAnswers / s.totalQuestions) * 100
    }));

    setTrendData(data);

    // Berechne Verbesserung (erste vs. letzte Hälfte)
    const midPoint = Math.floor(sorted.length / 2);
    const firstHalf = sorted.slice(0, midPoint);
    const secondHalf = sorted.slice(midPoint);

    const avgFirst = firstHalf.reduce((sum, s) => sum + s.averageTimePerQuestion, 0) / firstHalf.length;
    const avgSecond = secondHalf.reduce((sum, s) => sum + s.averageTimePerQuestion, 0) / secondHalf.length;

    const improvementPercent = ((avgFirst - avgSecond) / avgFirst) * 100;

    setImprovement({
      faster: improvementPercent > 0,
      percent: Math.abs(improvementPercent)
    });

  }, [sessions]);

  if (trendData.length < 2) {
    return (
      <Card>
        <Card.Header>
          <h5 className="mb-0">📈 Zeit-Trend & Lernfortschritt</h5>
        </Card.Header>
        <Card.Body>
          <p className="text-muted mb-0">
            Absolviere mindestens 2 Quiz, um deinen Zeit-Trend zu sehen.
          </p>
        </Card.Body>
      </Card>
    );
  }

  // Finde Min/Max für Skalierung
  const maxTime = Math.max(...trendData.map(d => d.avgTime));
  const minTime = Math.min(...trendData.map(d => d.avgTime));
  const timeRange = maxTime - minTime || 1;

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">📈 Zeit-Trend & Lernfortschritt</h5>
        <small style={{ opacity: 0.7 }}>Durchschnittliche Zeit pro Frage in Sekunden</small>
      </Card.Header>
      <Card.Body>
        {improvement && (
          <Alert variant={improvement.faster ? 'success' : 'info'} className="mb-3">
            <strong>
              {improvement.faster ? '🚀 Geschwindigkeitszuwachs!' : '⏱️ Tempo-Entwicklung'}
            </strong>
            <p className="mb-0 mt-1">
              {improvement.faster 
                ? `Du bist ${improvement.percent.toFixed(0)}% schneller geworden - das zeigt wachsende Sicherheit!`
                : improvement.percent > 5
                  ? `Du nimmst dir ${improvement.percent.toFixed(0)}% mehr Zeit. Das kann positiv sein, wenn du gründlicher überlegst.`
                  : 'Deine Antwortzeit bleibt konstant - du bist im gleichmäßigen Lernrhythmus.'
              }
            </p>
          </Alert>
        )}

        {/* Simple Trend Visualization */}
        <div className="mb-3">
          <div className="d-flex justify-content-between mb-2">
            <small style={{ opacity: 0.7 }}>Älteste Sessions</small>
            <small style={{ opacity: 0.7 }}>Neueste Sessions</small>
          </div>
          <div style={{ 
            display: 'flex', 
            gap: '4px',
            alignItems: 'flex-end',
            height: '120px',
            padding: '10px 0'
          }}>
            {trendData.map((data, index) => {
              const heightPercent = timeRange > 0 
                ? ((data.avgTime - minTime) / timeRange) * 100 
                : 50;
              const color = data.successRate >= 70 
                ? 'var(--bs-success)' 
                : data.successRate >= 50 
                  ? 'var(--bs-warning)' 
                  : 'var(--bs-danger)';

              return (
                <div
                  key={index}
                  style={{
                    flex: 1,
                    height: `${Math.max(heightPercent, 10)}%`,
                    backgroundColor: color,
                    borderRadius: '4px 4px 0 0',
                    opacity: 0.7,
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                  title={`${data.date}: Ø ${data.avgTime.toFixed(0)}s, ${data.successRate.toFixed(0)}%`}
                >
                  <div style={{
                    position: 'absolute',
                    bottom: '-20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    fontSize: '0.65rem',
                    whiteSpace: 'nowrap',
                    color: 'var(--bs-secondary-color)'
                  }}>
                    {data.avgTime.toFixed(0)}s
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-top pt-3">
          <div className="row g-2 text-center small">
            <div className="col-4">
              <div style={{ opacity: 0.7 }}>Durchschnitt</div>
              <strong>{(trendData.reduce((sum, d) => sum + d.avgTime, 0) / trendData.length).toFixed(0)}s</strong>
            </div>
            <div className="col-4">
              <div style={{ opacity: 0.7 }}>Schnellste</div>
              <strong className="text-success">{minTime.toFixed(0)}s</strong>
            </div>
            <div className="col-4">
              <div style={{ opacity: 0.7 }}>Langsamste</div>
              <strong className="text-warning">{maxTime.toFixed(0)}s</strong>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-top">
          <small style={{ opacity: 0.7 }}>
            <strong>Legende:</strong> Balkenhöhe = Antwortzeit (Sek/Frage) · Farbe = Erfolgsrate
            <br />
            🟢 Grün ≥70% · 🟡 Gelb ≥50% · 🔴 Rot &lt;50%
          </small>
        </div>
      </Card.Body>
    </Card>
  );
}
