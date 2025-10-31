import React, { useState } from 'react';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [prompt, setPrompt] = useState('');
  const [maxLength, setMaxLength] = useState(50);
  const [sentimentResult, setSentimentResult] = useState(null);
  const [classificationResult, setClassificationResult] = useState(null);
  const [generatedText, setGeneratedText] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('sentiment');

  const API_URL = 'http://localhost:8000';

  const analyzeSentiment = async () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/analyze-sentiment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });
      
      const data = await response.json();
      setSentimentResult(data.result);
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
      setSentimentResult({ error: 'Failed to analyze sentiment' });
    } finally {
      setLoading(false);
    }
  };

  const classifyText = async () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/classify-text`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });
      
      const data = await response.json();
      setClassificationResult(data.result);
    } catch (error) {
      console.error('Error classifying text:', error);
      setClassificationResult({ error: 'Failed to classify text' });
    } finally {
      setLoading(false);
    }
  };

  const generateText = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/generate-text`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          prompt: prompt,
          max_length: parseInt(maxLength)
        }),
      });
      
      const data = await response.json();
      setGeneratedText(data.result);
    } catch (error) {
      console.error('Error generating text:', error);
      setGeneratedText({ error: 'Failed to generate text' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>AI Demo Application</h1>
        <div className="tabs">
          <button 
            className={activeTab === 'sentiment' ? 'active' : ''} 
            onClick={() => setActiveTab('sentiment')}
          >
            Sentiment Analysis
          </button>
          <button 
            className={activeTab === 'classification' ? 'active' : ''} 
            onClick={() => setActiveTab('classification')}
          >
            Text Classification
          </button>
          <button 
            className={activeTab === 'generation' ? 'active' : ''} 
            onClick={() => setActiveTab('generation')}
          >
            Text Generation
          </button>
        </div>

        {activeTab === 'sentiment' && (
          <div className="tab-content">
            <h2>Sentiment Analysis</h2>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter text to analyze sentiment..."
              rows={4}
            />
            <button onClick={analyzeSentiment} disabled={loading}>
              {loading ? 'Analyzing...' : 'Analyze Sentiment'}
            </button>
            
            {sentimentResult && (
              <div className="result-container">
                <h3>Result:</h3>
                {sentimentResult.error ? (
                  <p className="error">{sentimentResult.error}</p>
                ) : (
                  <div>
                    <p><strong>Label:</strong> {sentimentResult[0]?.label}</p>
                    <p><strong>Score:</strong> {sentimentResult[0]?.score?.toFixed(4)}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'classification' && (
          <div className="tab-content">
            <h2>Text Classification</h2>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter text to classify..."
              rows={4}
            />
            <button onClick={classifyText} disabled={loading}>
              {loading ? 'Classifying...' : 'Classify Text'}
            </button>
            
            {classificationResult && (
              <div className="result-container">
                <h3>Result:</h3>
                {classificationResult.error ? (
                  <p className="error">{classificationResult.error}</p>
                ) : (
                  <div>
                    <p><strong>Label:</strong> {classificationResult[0]?.label}</p>
                    <p><strong>Score:</strong> {classificationResult[0]?.score?.toFixed(4)}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'generation' && (
          <div className="tab-content">
            <h2>Text Generation</h2>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter prompt for text generation..."
              rows={4}
            />
            <div className="input-group">
              <label>
                Max Length:
                <input
                  type="number"
                  value={maxLength}
                  onChange={(e) => setMaxLength(e.target.value)}
                  min={10}
                  max={200}
                />
              </label>
            </div>
            <button onClick={generateText} disabled={loading}>
              {loading ? 'Generating...' : 'Generate Text'}
            </button>
            
            {generatedText && (
              <div className="result-container">
                <h3>Generated Text:</h3>
                {generatedText.error ? (
                  <p className="error">{generatedText.error}</p>
                ) : (
                  <div className="generated-text">
                    {generatedText[0]?.generated_text}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;