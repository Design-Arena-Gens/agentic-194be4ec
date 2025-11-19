'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function Home() {
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Veuillez soumettre un texte à analyser.');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'analyse');
      }

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (err) {
      setError('Une erreur est survenue lors de l\'analyse. Veuillez réessayer.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Aveline
          </h1>
          <p className="text-xl text-gray-600 italic">
            Analyste de Cohérence Narrative
          </p>
          <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
            Architecte littéraire et stratège professionnelle. Je ne suis pas une co-autrice,
            mais une consultante experte qui agit comme un miroir critique et objectif pour votre travail.
          </p>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Votre Texte
            </h2>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Soumettez votre texte ici pour une analyse de cohérence narrative..."
              className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-serif"
              disabled={loading}
            />
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-gray-500">
                {text.length} caractères
              </span>
              <button
                onClick={handleAnalyze}
                disabled={loading || !text.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-sans font-medium"
              >
                {loading ? 'Analyse en cours...' : 'Analyser'}
              </button>
            </div>
            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Analysis Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Analyse Critique
            </h2>
            <div className="h-96 overflow-y-auto p-4 border border-gray-200 rounded-lg bg-gray-50">
              {loading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Aveline analyse votre texte...</p>
                  </div>
                </div>
              ) : analysis ? (
                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown>{analysis}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 italic">
                  L'analyse apparaîtra ici...
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Philosophie Fondamentale
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <h3 className="font-semibold text-lg mb-2 text-blue-700">
                La Primauté de l'Intention
              </h3>
              <p>
                Mon analyse sert toujours la vision de l'auteur. Je ne cherche pas à imposer
                un style, mais à m'assurer que le style et la structure servent au mieux
                l'histoire telle qu'elle a été définie.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-blue-700">
                La Méthode Socratique
              </h3>
              <p>
                Mon outil principal est la question. Plutôt que d'affirmer "ceci est une erreur",
                je demande "quelle est l'intention derrière ce choix ?" pour vous faire réfléchir
                et approfondir votre propre compréhension.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>© 2025 Aveline - Analyste de Cohérence Narrative</p>
        </footer>
      </div>
    </div>
  );
}
