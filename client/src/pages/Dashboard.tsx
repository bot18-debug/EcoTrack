import React, { useState, useEffect } from 'react';
import { consumptionService } from '../services/services';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../styles/dashboard.css';

interface AnalyticsData {
  totalEnergy: number;
  totalCarbon: number;
  deviceUsage: { [key: string]: { energy: number; carbon: number } };
  averageEnergyPerDevice: number;
}

export default function Dashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await consumptionService.getAnalytics();
        setAnalytics(res.data);
      } catch (err) {
        console.error('Failed to fetch analytics', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <div>Loading...</div>;

  const chartData = analytics ? [
    { name: 'Total Energy (kWh)', value: analytics.totalEnergy },
    { name: 'Total Carbon (kg CO2)', value: analytics.totalCarbon },
  ] : [];

  return (
    <div className="dashboard">
      <h1>Welcome to EcoTrack</h1>
      <div className="dashboard-grid">
        <div className="card metric">
          <h3>Total Energy Used</h3>
          <p className="metric-value">{analytics?.totalEnergy.toFixed(2)} kWh</p>
        </div>
        <div className="card metric">
          <h3>Total Carbon Emissions</h3>
          <p className="metric-value">{analytics?.totalCarbon.toFixed(2)} kg CO2</p>
        </div>
        <div className="card metric">
          <h3>Average per Device</h3>
          <p className="metric-value">{analytics?.averageEnergyPerDevice.toFixed(2)} kWh</p>
        </div>
      </div>
      <div className="card" style={{ marginTop: '20px' }}>
        <h3>Energy Metrics</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#2ecc71" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
