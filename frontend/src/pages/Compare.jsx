import { useState } from 'react';

function Compare() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!resumeText || !jobDescription) {
      alert('Please enter both resume text and job description');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/analyze-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeText, jobDescription }),
      });

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to analyze resume');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Resume Analysis</h1>
      
      <div style={{ marginBottom: '2rem' }}>
        <h3>Resume Text</h3>
        <textarea
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Paste your resume text here..."
          style={{ width: '100%', height: '200px', padding: '1rem' }}
        />
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3>Job Description</h3>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          style={{ width: '100%', height: '200px', padding: '1rem' }}
        />
      </div>

      <button 
        onClick={handleAnalyze} 
        disabled={loading}
        style={{ 
          padding: '1rem 2rem', 
          backgroundColor: loading ? '#ccc' : '#646cff',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Analyzing...' : 'Analyze Resume'}
      </button>

      {analysis && (
        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <h3>Analysis Results</h3>
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
            {analysis}
          </pre>
        </div>
      )}
    </div>
  );
}

export default Compare;
