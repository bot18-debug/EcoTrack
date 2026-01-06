import React, { useState, useEffect } from 'react';
import { consumptionService } from '../services/services';
import '../styles/analytics.css';

interface Recommendation {
  recommendations: string[];
}

export default function Analytics() {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const res = await consumptionService.getRecommendations();
        setRecommendations(res.data.recommendations);
      } catch (err) {
        console.error('Failed to fetch recommendations', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="analytics-container">
      <h1>Energy Saving Recommendations</h1>
      <div className="recommendations-grid">
        {recommendations.map((rec, index) => (
          <div key={index} className="card recommendation-card">
            <div className="recommendation-icon">💡</div>
            <p>{rec}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
