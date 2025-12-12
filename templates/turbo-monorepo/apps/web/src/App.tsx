// @ts-nocheck
import { Button } from '@{{projectName}}/ui';

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>
        🚀 Welcome to {{projectName}}
      </h1>
      <p style={{ fontSize: '1.25rem', color: '#666', marginBottom: '2rem' }}>
        A modern monorepo powered by Turbo
      </p>
      <Button onClick={() => alert('Hello from shared UI!')}>
        Click me!
      </Button>
    </div>
  );
}

export default App;
