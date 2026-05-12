import { Link } from 'wouter';

function Home() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Resume AI Tool</h1>
      <p>Analyze your resume against job descriptions with AI</p>
      <Link href="/compare">
        <button style={{ marginTop: '2rem', padding: '1rem 2rem' }}>
          Compare Resume
        </button>
      </Link>
    </div>
  );
}

export default Home;
