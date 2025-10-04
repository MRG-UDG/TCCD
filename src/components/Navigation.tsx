import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useIsPWA } from '../hooks/useIsPWA';

export function Navigation() {
  const isPWA = useIsPWA();

  // In PWA-Modus: Navigation ausblenden (Bottom Nav wird verwendet)
  if (isPWA) {
    return null;
  }

  return (
    <Navbar 
      bg="primary" 
      variant="dark" 
      expand="lg" 
      className="mb-4" 
      sticky="top"
      style={{
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        zIndex: 1020
      }}
    >
      <Container>
        <Navbar.Brand as={Link} to="/">
          <strong>TCCD Quiz Trainer</strong>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/quiz/new">Neues Quiz</Nav.Link>
            <Nav.Link as={Link} to="/stats">Statistiken</Nav.Link>
            <Nav.Link as={Link} to="/trophies">🏆 Trophäen</Nav.Link>
            <Nav.Link as={Link} to="/challenges">💪 Challenges</Nav.Link>
            <Nav.Link as={Link} to="/level">🎯 Level</Nav.Link>
            <Nav.Link as={Link} to="/settings">Einstellungen</Nav.Link>
            <Nav.Link as={Link} to="/pdf">
              📚 Study Guide
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
