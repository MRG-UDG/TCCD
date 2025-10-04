import { Card, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { db } from '../db/database';
import { useState, useEffect } from 'react';

export function StreakHeatmap() {
  const [activityData, setActivityData] = useState<Map<string, number>>(new Map());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActivityData();
  }, []);

  const loadActivityData = async () => {
    // Lade alle abgeschlossenen Sessions
    const sessions = await db.sessions
      .where('completedAt')
      .above(new Date(0))
      .toArray();

    // Gruppiere nach Datum
    const dateMap = new Map<string, number>();
    
    sessions.forEach(session => {
      if (!session.completedAt) return;
      const date = new Date(session.completedAt);
      date.setHours(0, 0, 0, 0);
      const dateStr = date.toISOString().split('T')[0];
      
      dateMap.set(dateStr, (dateMap.get(dateStr) || 0) + 1);
    });

    setActivityData(dateMap);
    setLoading(false);
  };

  // Generiere die letzten 12 Wochen (84 Tage)
  const generateWeeks = () => {
    const weeks: Date[][] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Berechne den Startpunkt (12 Wochen zurück, ab Montag)
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - 83); // 12 Wochen = 84 Tage
    
    // Gehe zum nächsten Montag zurück
    const dayOfWeek = startDate.getDay();
    const daysToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    startDate.setDate(startDate.getDate() - daysToMonday);

    // Generiere Wochen
    let currentDate = new Date(startDate);
    let currentWeek: Date[] = [];

    while (currentDate <= today) {
      currentWeek.push(new Date(currentDate));
      
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      
      currentDate.setDate(currentDate.getDate() + 1);
    }

    // Füge unvollständige Woche hinzu
    if (currentWeek.length > 0) {
      weeks.push(currentWeek);
    }

    return weeks;
  };

  // Prüfe ob in dieser Woche ein neuer Monat beginnt
  const getMonthLabelForWeek = (week: Date[], weekIndex: number, allWeeks: Date[][]): string => {
    // Wenn erste Woche, zeige den Monat des ersten Tages
    if (weekIndex === 0) {
      return week[0].toLocaleDateString('de-DE', { month: 'short' });
    }
    
    // Finde den ersten Tag in dieser Woche, der einen anderen Monat hat als alle Tage der vorherigen Woche
    const prevWeek = allWeeks[weekIndex - 1];
    const prevMonth = prevWeek[prevWeek.length - 1].getMonth(); // Letzter Tag der vorherigen Woche
    
    // Durchlaufe alle Tage dieser Woche und finde den ersten mit neuem Monat
    for (const day of week) {
      if (day.getMonth() !== prevMonth) {
        return day.toLocaleDateString('de-DE', { month: 'short' });
      }
    }
    
    return '';
  };

  const getIntensityClass = (count: number): string => {
    if (count === 0) return 'intensity-0';
    if (count === 1) return 'intensity-1';
    if (count === 2) return 'intensity-2';
    if (count <= 4) return 'intensity-3';
    return 'intensity-4';
  };

  const getTooltipText = (date: Date, count: number): string => {
    const dateStr = date.toLocaleDateString('de-DE', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
    
    if (count === 0) {
      return `${dateStr}: Keine Aktivität`;
    }
    return `${dateStr}: ${count} Quiz${count === 1 ? '' : 'e'} absolviert`;
  };

  const weeks = generateWeeks();
  const weekdays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  if (loading) {
    return (
      <Card className="shadow-sm h-100">
        <Card.Body>
          <div className="text-center py-3">
            <div className="spinner-border spinner-border-sm text-primary" role="status">
              <span className="visually-hidden">Lädt...</span>
            </div>
          </div>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm h-100">
      <Card.Body className="d-flex flex-column">
        <h5 className="mb-3">📅 Aktivitäts-Historie (letzte 12 Wochen)</h5>
        
        <div className="flex-grow-1 d-flex flex-column justify-content-center">
          <div className="heatmap-container" style={{ overflowX: 'auto', paddingTop: '16px' }}>
            <div className="d-flex gap-1" style={{ minWidth: 'fit-content' }}>
              {/* Wochentag-Labels */}
              <div className="d-flex flex-column gap-1 me-2" style={{ position: 'relative' }}>
                {weekdays.map((day, idx) => (
                  <div 
                    key={day}
                    className="text-body"
                    style={{ 
                      height: '12px',
                      fontSize: '0.65rem',
                      opacity: 0.6,
                      lineHeight: '12px'
                    }}
                  >
                    {idx % 2 === 0 ? day : ''}
                  </div>
                ))}
              </div>

              {/* Heatmap Grid */}
              {weeks.map((week, weekIndex) => {
                const monthLabel = getMonthLabelForWeek(week, weekIndex, weeks);
                
                return (
                  <div key={weekIndex} className="d-flex flex-column gap-1" style={{ position: 'relative' }}>
                    {/* Monatslabel - absolute positioniert */}
                    {monthLabel && (
                      <div 
                        className="text-body" 
                        style={{ 
                          position: 'absolute',
                          top: '-16px',
                          left: '0',
                          fontSize: '0.65rem', 
                          opacity: 0.6, 
                          fontWeight: 'bold',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {monthLabel}
                      </div>
                    )}
                    
                    {/* Tage der Woche */}
                    {week.map((date, dayIndex) => {
                      const dateStr = date.toISOString().split('T')[0];
                      const count = activityData.get(dateStr) || 0;
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      const isFuture = date > today;

                      if (isFuture) {
                        return <div key={dayIndex} style={{ width: '12px', height: '12px' }}></div>;
                      }

                      return (
                        <OverlayTrigger
                          key={dayIndex}
                          placement="top"
                          overlay={<Tooltip>{getTooltipText(date, count)}</Tooltip>}
                        >
                          <div
                            className={`heatmap-cell ${getIntensityClass(count)}`}
                            style={{
                              width: '12px',
                              height: '12px',
                              borderRadius: '2px',
                              border: '1px solid var(--bs-border-color)',
                              cursor: 'pointer'
                            }}
                          />
                        </OverlayTrigger>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legende */}
          <div className="d-flex align-items-center gap-2 mt-3" style={{ fontSize: '0.75rem' }}>
            <span className="text-body" style={{ opacity: 0.6 }}>Weniger</span>
            <div className="d-flex gap-1">
              {[0, 1, 2, 3, 4].map(level => (
                <div
                  key={level}
                  className={`heatmap-cell intensity-${level}`}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '2px',
                    border: '1px solid var(--bs-border-color)'
                  }}
                />
              ))}
            </div>
            <span className="text-body" style={{ opacity: 0.6 }}>Mehr</span>
          </div>
        </div>
      </Card.Body>

      {/* CSS für Heatmap */}
      <style>
        {`
          .heatmap-cell {
            transition: transform 0.2s;
          }
          .heatmap-cell:hover {
            transform: scale(1.3);
            z-index: 10;
            position: relative;
          }
          
          /* Light Mode */
          [data-bs-theme="light"] .intensity-0 {
            background-color: #ebedf0;
          }
          [data-bs-theme="light"] .intensity-1 {
            background-color: #ff8700;
            opacity: 0.3;
          }
          [data-bs-theme="light"] .intensity-2 {
            background-color: #ff8700;
            opacity: 0.5;
          }
          [data-bs-theme="light"] .intensity-3 {
            background-color: #ff8700;
            opacity: 0.7;
          }
          [data-bs-theme="light"] .intensity-4 {
            background-color: #ff8700;
            opacity: 1;
          }
          
          /* Dark Mode - Hellere, besser sichtbare Farben */
          [data-bs-theme="dark"] .intensity-0 {
            background-color: #2d2d2d;
          }
          [data-bs-theme="dark"] .intensity-1 {
            background-color: #ff9933;
            opacity: 0.4;
          }
          [data-bs-theme="dark"] .intensity-2 {
            background-color: #ff9933;
            opacity: 0.6;
          }
          [data-bs-theme="dark"] .intensity-3 {
            background-color: #ff9933;
            opacity: 0.8;
          }
          [data-bs-theme="dark"] .intensity-4 {
            background-color: #ff9933;
            opacity: 1;
          }
        `}
      </style>
    </Card>
  );
}
