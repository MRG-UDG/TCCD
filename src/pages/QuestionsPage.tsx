import { Container, Row, Col, Card, Table, Badge, Button, Alert, Form, InputGroup, Modal } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, Question } from '../db/database';
import { questions as initialQuestions } from '../db/questions';
import { navigateToPDFPage } from '../utils/pdfNavigation';

type SortField = 'question' | 'category' | 'difficulty' | 'pdfPage';
type SortDirection = 'asc' | 'desc';

export function QuestionsPage() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Filter states
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  
  // Sort states
  const [sortField, setSortField] = useState<SortField>('question');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  useEffect(() => {
    loadQuestions();
  }, []);

  useEffect(() => {
    applyFiltersAndSort();
  }, [questions, searchText, selectedCategory, selectedDifficulty, sortField, sortDirection]);

  const loadQuestions = async () => {
    const dbQuestions = await db.questions.toArray();
    setQuestions(dbQuestions);
    setIsInitialized(dbQuestions.length > 0);
  };

  const applyFiltersAndSort = () => {
    let filtered = [...questions];

    // Freitext-Suche
    if (searchText.trim()) {
      const searchLower = searchText.toLowerCase();
      filtered = filtered.filter(q => 
        q.question.toLowerCase().includes(searchLower) ||
        q.explanation.toLowerCase().includes(searchLower) ||
        q.answers.some(a => a.text.toLowerCase().includes(searchLower))
      );
    }

    // Kategorie-Filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(q => q.category === selectedCategory);
    }

    // Schwierigkeits-Filter
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(q => q.difficulty === selectedDifficulty);
    }

    // Sortierung
    filtered.sort((a, b) => {
      let comparison = 0;

      // Primäre Sortierung
      switch (sortField) {
        case 'question':
          comparison = a.question.localeCompare(b.question);
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          // Sekundäre Sortierung nach Frage
          if (comparison === 0) {
            comparison = a.question.localeCompare(b.question);
          }
          break;
        case 'difficulty':
          const difficultyOrder = { easy: 1, medium: 2, hard: 3, mixed: 4 };
          comparison = difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
          // Sekundäre Sortierung nach Frage
          if (comparison === 0) {
            comparison = a.question.localeCompare(b.question);
          }
          break;
        case 'pdfPage':
          const aPage = a.pdfPage || 0;
          const bPage = b.pdfPage || 0;
          comparison = aPage - bPage;
          // Sekundäre Sortierung nach Frage
          if (comparison === 0) {
            comparison = a.question.localeCompare(b.question);
          }
          break;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    setFilteredQuestions(filtered);
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Toggle direction if same field
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // New field, default to ascending
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <span className="ms-1 text-muted">⇅</span>;
    }
    return sortDirection === 'asc' 
      ? <span className="ms-1">↑</span> 
      : <span className="ms-1">↓</span>;
  };

  const initializeDatabase = async () => {
    if (window.confirm('Möchtest du die Datenbank mit den Standard-Fragen initialisieren?')) {
      try {
        await db.questions.bulkAdd(initialQuestions as any);
        await loadQuestions();
        alert('Datenbank erfolgreich initialisiert!');
      } catch (error) {
        console.error('Fehler beim Initialisieren:', error);
        alert('Fehler beim Initialisieren der Datenbank.');
      }
    }
  };

  const resetDatabase = async () => {
    if (window.confirm('ACHTUNG: Möchtest du wirklich ALLE Daten löschen?')) {
      if (window.confirm('Bist du dir wirklich sicher?')) {
        try {
          await db.questions.clear();
          await db.sessions.clear();
          await db.stats.clear();
          await loadQuestions();
          alert('Datenbank erfolgreich zurückgesetzt!');
        } catch (error) {
          console.error('Fehler:', error);
        }
      }
    }
  };

  const resetFilters = () => {
    setSearchText('');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
  };

  const handleQuestionClick = (question: Question) => {
    setSelectedQuestion(question);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedQuestion(null);
  };

  // Extrahiere eindeutige Kategorien
  const categories = Array.from(new Set(questions.map(q => q.category))).sort();

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>📝 Fragenverwaltung</h2>
        </Col>
      </Row>

      {!isInitialized && (
        <Alert variant="info">
          <Alert.Heading>Datenbank leer</Alert.Heading>
          <p>
            Es wurden keine Fragen gefunden. Die Datenbank sollte normalerweise beim App-Start automatisch initialisiert werden.
          </p>
          <Button variant="primary" onClick={initializeDatabase}>
            Jetzt manuell initialisieren
          </Button>
        </Alert>
      )}

      {isInitialized && (
        <>
          <Row className="mb-4 g-2">
            <Col xs={6} md={3}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3 className="text-primary">{questions.length}</h3>
                  <small>Fragen insgesamt</small>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={6} md={3}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3 className="text-typo3-blue">{filteredQuestions.length}</h3>
                  <small>Gefilterte Fragen</small>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={6} md={3}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3 className="text-typo3-petrol">{categories.length}</h3>
                  <small>Kategorien</small>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={6} md={3}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3 className="text-success">
                    {questions.filter(q => q.pdfPage).length}
                  </h3>
                  <small>Mit PDF-Referenz</small>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Filter Section */}
          <Row className="mb-3">
            <Col>
              <Card className="card-accent-top">
                <Card.Header className="bg-light">
                  <strong>🔍 Filter</strong>
                </Card.Header>
                <Card.Body>
                  <Row className="g-3">
                    <Col md={4}>
                      <Form.Label>Freitext-Suche</Form.Label>
                      <InputGroup>
                        <InputGroup.Text>🔎</InputGroup.Text>
                        <Form.Control
                          type="text"
                          placeholder="Frage, Antwort oder Erklärung durchsuchen..."
                          value={searchText}
                          onChange={(e) => setSearchText(e.target.value)}
                        />
                      </InputGroup>
                    </Col>
                    <Col md={3}>
                      <Form.Label>Kategorie</Form.Label>
                      <Form.Select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                      >
                        <option value="all">Alle Kategorien</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </Form.Select>
                    </Col>
                    <Col md={3}>
                      <Form.Label>Schwierigkeit</Form.Label>
                      <Form.Select
                        value={selectedDifficulty}
                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                      >
                        <option value="all">Alle Schwierigkeiten</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                        <option value="mixed">Mixed</option>
                      </Form.Select>
                    </Col>
                    <Col md={2} className="d-flex align-items-end">
                      <Button 
                        variant="outline-secondary" 
                        onClick={resetFilters}
                        className="w-100"
                      >
                        ✕ Filter zurücksetzen
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col>
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <span>Fragen ({filteredQuestions.length})</span>
                  {(searchText || selectedCategory !== 'all' || selectedDifficulty !== 'all') && (
                    <Badge bg="info">Filter aktiv</Badge>
                  )}
                </Card.Header>
                <Card.Body className="p-0">
                  <div className="table-responsive">
                    <Table hover className="mb-0">
                      <thead>
                        <tr>
                          <th 
                            style={{ cursor: 'pointer', userSelect: 'none' }}
                            onClick={() => handleSort('question')}
                            className="d-none d-md-table-cell"
                          >
                            Frage {getSortIcon('question')}
                          </th>
                          <th 
                            style={{ cursor: 'pointer', userSelect: 'none' }}
                            onClick={() => handleSort('question')}
                            className="d-md-none"
                          >
                            Frage {getSortIcon('question')}
                          </th>
                          <th 
                            style={{ cursor: 'pointer', userSelect: 'none' }}
                            onClick={() => handleSort('category')}
                            className="d-none d-md-table-cell"
                          >
                            Kategorie {getSortIcon('category')}
                          </th>
                          <th 
                            style={{ cursor: 'pointer', userSelect: 'none' }}
                            onClick={() => handleSort('difficulty')}
                            className="d-none d-md-table-cell"
                          >
                            Schwierigkeit {getSortIcon('difficulty')}
                          </th>
                          <th 
                            style={{ cursor: 'pointer', userSelect: 'none' }}
                            onClick={() => handleSort('category')}
                            className="d-md-none"
                          >
                            Info {getSortIcon('category')}
                          </th>
                          <th 
                            className="text-center d-none d-md-table-cell"
                            style={{ cursor: 'pointer', userSelect: 'none' }}
                            onClick={() => handleSort('pdfPage')}
                          >
                            PDF Seite {getSortIcon('pdfPage')}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredQuestions.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="text-center text-muted py-4">
                              {searchText || selectedCategory !== 'all' || selectedDifficulty !== 'all' 
                                ? '🔍 Keine Fragen gefunden, die den Filterkriterien entsprechen'
                                : 'Keine Fragen vorhanden'
                              }
                            </td>
                          </tr>
                        ) : (
                          filteredQuestions.map((q) => (
                            <tr 
                              key={q.id} 
                              onClick={() => handleQuestionClick(q)}
                              style={{ cursor: 'pointer' }}
                            >
                              {/* Desktop: Frage ohne PDF */}
                              <td className="d-none d-md-table-cell">
                                <small>{q.question.substring(0, 100)}{q.question.length > 100 ? '...' : ''}</small>
                              </td>
                              
                              {/* Mobile: Frage mit PDF Badge inline */}
                              <td className="d-md-none">
                                <div>
                                  <small className="d-block mb-1">
                                    {q.question.substring(0, 80)}{q.question.length > 80 ? '...' : ''}
                                  </small>
                                  {q.pdfPage && (
                                    <Badge bg="success" className="badge-sm">S. {q.pdfPage}</Badge>
                                  )}
                                </div>
                              </td>
                              
                              {/* Desktop: Kategorie */}
                              <td className="d-none d-md-table-cell">
                                <Badge bg="info">{q.category}</Badge>
                              </td>
                              
                              {/* Desktop: Schwierigkeit */}
                              <td className="d-none d-md-table-cell">
                                <Badge className={`badge-difficulty-${q.difficulty}`}>
                                  {q.difficulty}
                                </Badge>
                              </td>
                              
                              {/* Mobile: Kategorie + Schwierigkeit kombiniert */}
                              <td className="d-md-none" style={{ minWidth: '90px' }}>
                                <div className="d-flex flex-column gap-1">
                                  <Badge bg="info" className="badge-sm text-truncate" style={{ fontSize: '0.65rem' }}>
                                    {q.category.length > 20 ? q.category.substring(0, 18) + '...' : q.category}
                                  </Badge>
                                  <Badge className={`badge-difficulty-${q.difficulty} badge-sm`} style={{ fontSize: '0.65rem' }}>
                                    {q.difficulty}
                                  </Badge>
                                </div>
                              </td>
                              
                              {/* Desktop: PDF Seite */}
                              <td className="text-center d-none d-md-table-cell">
                                {q.pdfPage ? (
                                  <Badge bg="success">S. {q.pdfPage}</Badge>
                                ) : (
                                  <small className="text-muted">-</small>
                                )}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col>
              <Button variant="danger" onClick={resetDatabase}>
                Datenbank zurücksetzen
              </Button>
            </Col>
          </Row>
        </>
      )}

      {/* Question Detail Modal */}
      <Modal 
        show={showModal} 
        onHide={handleCloseModal} 
        size="lg"
        scrollable
      >
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>
            Frage Details
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedQuestion && (
            <>
              {/* Metadata */}
              <div className="mb-3 d-flex gap-2 flex-wrap">
                <Badge bg="info">{selectedQuestion.category}</Badge>
                <Badge className={`badge-difficulty-${selectedQuestion.difficulty}`}>
                  {selectedQuestion.difficulty}
                </Badge>
                {selectedQuestion.pdfPage && (
                  <Badge 
                    bg="success"
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      navigateToPDFPage(navigate, selectedQuestion.pdfPage!);
                      handleCloseModal();
                    }}
                    title="Klicken, um zur PDF-Seite zu springen"
                  >
                    📖 PDF Seite {selectedQuestion.pdfPage}
                  </Badge>
                )}
              </div>

              {/* Question */}
              <Card className="mb-3 border-primary">
                <Card.Header className="bg-primary text-white">
                  <strong>❓ Frage</strong>
                </Card.Header>
                <Card.Body>
                  <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>
                    {selectedQuestion.question}
                  </p>
                </Card.Body>
              </Card>

              {/* Answers */}
              <Card className="mb-3 border-info">
                <Card.Header className="bg-info text-white">
                  <strong>💡 Antwortmöglichkeiten</strong>
                </Card.Header>
                <Card.Body>
                  {selectedQuestion.answers.map((answer, index) => {
                    const isCorrect = selectedQuestion.correctAnswerIndices.includes(index);
                    return (
                      <div 
                        key={index}
                        className={`p-3 mb-2 rounded ${
                          isCorrect 
                            ? 'border-success bg-success-subtle' 
                            : 'border bg-light'
                        }`}
                      >
                        <div className="d-flex align-items-start">
                          <span className="me-2">
                            {isCorrect ? '✅' : '⭕'}
                          </span>
                          <div className="flex-grow-1">
                            {answer.text}
                            {isCorrect && (
                              <Badge bg="success" className="ms-2">
                                Richtige Antwort
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </Card.Body>
              </Card>

              {/* Explanation */}
              <Card className="border-warning">
                <Card.Header className="bg-warning text-dark">
                  <strong>📚 Erklärung</strong>
                </Card.Header>
                <Card.Body>
                  <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>
                    {selectedQuestion.explanation}
                  </p>
                  {selectedQuestion.pdfPage && (
                    <div className="mt-3 pt-3 border-top">
                      <small className="text-muted">
                        📖 Weitere Details im TCCD Study Guide auf Seite {selectedQuestion.pdfPage}
                      </small>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </>
          )}
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-between">
          {selectedQuestion?.pdfPage && (
            <Button 
              variant="outline-primary"
              size="sm"
              onClick={() => {
                if (selectedQuestion.pdfPage) {
                  navigateToPDFPage(navigate, selectedQuestion.pdfPage);
                  handleCloseModal();
                }
              }}
            >
              📚 Zur Seite {selectedQuestion.pdfPage} springen
            </Button>
          )}
          <Button variant="secondary" onClick={handleCloseModal} className="ms-auto">
            Schließen
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
