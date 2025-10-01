# TCCD Quiz - Seitenzahlen Integration

## ✅ Status: Seitenzahlen hinzugefügt

Alle Fragen haben jetzt das optionale Feld `pdfPage` zur Referenz auf das TCCD PDF Study Guide.

## Anzeige im Quiz

Die Seitenzahl wird im Quiz **unauffällig** angezeigt:

```tsx
// Beispiel: Quiz-Komponente
<div className="question-header">
  <h3>{question.question}</h3>
  {question.pdfPage && (
    <small className="text-muted ms-2">
      (PDF S. {question.pdfPage})
    </small>
  )}
</div>
```

## Integration im Code

### Database Schema
```typescript
export interface Question {
  id?: number;
  category: string;
  question: string;
  answers: Answer[];
  correctAnswerIndices: number[];
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  pdfPage?: number; // ⭐ NEU: Seitenzahl aus PDF
}
```

### Verwendung
```typescript
const question = questions[0];
if (question.pdfPage) {
  console.log(`Siehe PDF Seite ${question.pdfPage}`);
}
```

## Seitenzahlen-Mapping Übersicht

| Kategorie | Seiten-Range | Anzahl Fragen |
|-----------|--------------|---------------|
| Programming Basics | 3-22 | 10 |
| Version Control | 24-47 | 14 |
| General TYPO3 Knowledge | 49-74 | 12 |
| TYPO3 Core Architecture | 76-129 | 14 |
| Extension Architecture | 131-178 | 14 |
| Building Extensions | 179-269 | 24 |
| Templating & Outputs | 271-298 | 15 |
| Security | 300-315 | 8 |
| TypoScript | Gemischt | 2 |

## Nächste Schritte zur vollständigen Integration

1. ✅ Database Schema erweitert (`pdfPage?: number`)
2. ✅ Kategorie 1-3 aktualisiert mit Seitenzahlen
3. 🚧 Kategorie 4-9 - Seitenzahlen-Mapping erstellt
4. 🔲 Quiz-UI anpassen zur Anzeige der Seitenzahl
5. 🔲 Detailansicht mit Link "Im PDF nachschlagen"

## UI Vorschlag

### Variante 1: Neben der Frage (dezent)
```
Frage 15/75                                    PDF S. 264
╔════════════════════════════════════════════════════╗
║ Which function calls clear TYPO3's page cache?    ║
╚════════════════════════════════════════════════════╝
```

### Variante 2: Bei der Erklärung
```
✓ Richtig!

Erklärung:
Use $dataHandler->clear_cacheCmd($cacheCmd)...

📖 Mehr Details: TCCD Study Guide Seite 267
```

### Variante 3: Als Tooltip
```
[i] Hover über Frage-Icon zeigt: "PDF Seite 267"
```

## Implementierungs-Beispiel

```tsx
// In QuizQuestion.tsx
interface QuizQuestionProps {
  question: Question;
  // ...
}

export const QuizQuestion: React.FC<QuizQuestionProps> = ({ question }) => {
  return (
    <div className="question-container">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <h4 className="question-text">{question.question}</h4>
        {question.pdfPage && (
          <span className="badge bg-secondary ms-2" 
                title={`TCCD Study Guide Seite ${question.pdfPage}`}>
            PDF S. {question.pdfPage}
          </span>
        )}
      </div>
      {/* Rest der Question Component */}
    </div>
  );
};
```

## Vorteile

- ✅ Schneller Rückbezug zum PDF
- ✅ Vertiefte Lernmöglichkeit
- ✅ Nachschlagen bei Unklarheiten
- ✅ Professionelle Lernerfahrung
- ✅ Einfache Wartung und Updates

## PDF Referenz

**Quelle:** TYPO3 CMS Certified Developer Study Guide, 3rd Edition
**Version:** 8 (March 2025)
**Autor:** Michael Schams
**Seiten:** 321 total
