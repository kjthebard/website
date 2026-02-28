'use client';

import { useState } from 'react';

interface WordResponse {
  word: string;
  count: number;
}

export default function DuckGame() {
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');
  const [stats, setStats] = useState<{ responses: WordResponse[]; total: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/duck', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: input }),
      });

      const data = await response.json();
      
      if (data.success) {
        setMessage('🦆 Quack! Your word has been recorded!');
        setInput('');
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (error) {
      setMessage('❌ Failed to save your response');
    } finally {
      setLoading(false);
    }
  };

  const handleShowStats = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/duck');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl shadow-lg">
      <div className="text-center mb-8">
        <div className="text-8xl mb-4 animate-bounce">🦆</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">The Duck Game</h2>
        <p className="text-gray-600">
          Tell the duck what's on your mind! Every word you share helps train our duck AI.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a word for the duck..."
            className="flex-1 px-4 py-3 rounded-xl border-2 border-yellow-300 focus:border-yellow-500 focus:outline-none text-lg bg-white shadow-sm"
            maxLength={50}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-gray-800 font-semibold rounded-xl transition-colors shadow-md"
          >
            {loading ? '...' : 'Tell Duck!'}
          </button>
        </div>
      </form>

      {message && (
        <div className="mb-6 p-4 bg-white rounded-xl shadow-sm text-center text-lg font-medium">
          {message}
        </div>
      )}

      <div className="text-center">
        <button
          onClick={handleShowStats}
          disabled={loading}
          className="px-6 py-2 bg-orange-400 hover:bg-orange-500 disabled:bg-gray-300 text-white font-medium rounded-lg transition-colors"
        >
          {loading ? 'Loading...' : 'View Duck Statistics'}
        </button>
      </div>

      {stats && (
        <div className="mt-8 p-6 bg-white rounded-xl shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Duck Word Statistics</h3>
            <span className="text-2xl font-bold text-orange-500">{stats.total} total words</span>
          </div>
          
          {stats.responses.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No words recorded yet. Be the first!</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {stats.responses.slice(0, 10).map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-yellow-50">
                  <span className="text-2xl">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🔤'}
                  </span>
                  <span className="flex-1 font-medium text-gray-700">{item.word}</span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}