import AddStudent from './components/AddStudent';
import ViewStudents from './components/ViewStudents';

function App() {
  return (
    <div style={{ 
      backgroundColor: '#000000', 
      minHeight: '100vh', 
      color: '#ffffff', 
      fontFamily: '"Segoe UI", Roboto, sans-serif',
      padding: '40px 20px' 
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ 
          textAlign: 'center', 
          fontSize: '2.5rem', 
          marginBottom: '40px',
          letterSpacing: '2px',
          color: '#38bdf8' 
        }}>
          STUDENT PORTFOLIO <span style={{color: '#fff', fontWeight: 'lighter'}}>| MERN</span>
        </h1>
        <AddStudent />
        <ViewStudents />
        <footer style={{ textAlign: 'center', marginTop: '50px', opacity: 0.5, fontSize: '0.8rem' }}>
          MIT-WPU Portfolio Management System © 2026
        </footer>
      </div>
    </div>
  );
}

export default App;