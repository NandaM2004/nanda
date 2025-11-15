import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import Papa from 'papaparse';

function App() {
  const [claimsData, setClaimsData] = useState([]);
  const [demographicsData, setDemographicsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});

  useEffect(() => {
    // Load Claims Data
    fetch('/claims.csv')
      .then(response => response.text())
      .then(text => {
        Papa.parse(text, {
          header: true,
          complete: (results) => {
            setClaimsData(results.data.filter(row => row.claim_id));
          }
        });
      });

    // Load Demographics Data
    fetch('/cust_demographics.csv')
      .then(response => response.text())
      .then(text => {
        Papa.parse(text, {
          header: true,
          complete: (results) => {
            setDemographicsData(results.data.filter(row => row.CUST_ID));
            setLoading(false);
          }
        });
      });
  }, []);

  const statistics = useMemo(() => {
    if (claimsData.length === 0) return {};

    const totalClaims = claimsData.length;
    const fraudulentClaims = claimsData.filter(c => c.fraudulent === 'Yes').length;
    const fraudRate = ((fraudulentClaims / totalClaims) * 100).toFixed(2);

    // Calculate total claim amount
    const totalAmount = claimsData.reduce((sum, claim) => {
      const amount = claim.claim_amount?.replace(/[$,]/g, '');
      return sum + (amount && amount !== 'NA' ? parseFloat(amount) : 0);
    }, 0);

    const avgAmount = (totalAmount / totalClaims).toFixed(2);

    // Incident cause distribution
    const incidentCauses = {};
    claimsData.forEach(claim => {
      const cause = claim.incident_cause || 'Unknown';
      incidentCauses[cause] = (incidentCauses[cause] || 0) + 1;
    });

    // Claim type distribution
    const claimTypes = {};
    claimsData.forEach(claim => {
      const type = claim.claim_type || 'Unknown';
      claimTypes[type] = (claimTypes[type] || 0) + 1;
    });

    // Claim area distribution
    const claimAreas = {};
    claimsData.forEach(claim => {
      const area = claim.claim_area || 'Unknown';
      claimAreas[area] = (claimAreas[area] || 0) + 1;
    });

    // Gender distribution from demographics
    const genderDist = {};
    demographicsData.forEach(demo => {
      const gender = demo.gender || 'Unknown';
      genderDist[gender] = (genderDist[gender] || 0) + 1;
    });

    // Segment distribution
    const segmentDist = {};
    demographicsData.forEach(demo => {
      const segment = demo.Segment || 'Unknown';
      segmentDist[segment] = (segmentDist[segment] || 0) + 1;
    });

    // State distribution (top 10)
    const stateDist = {};
    demographicsData.forEach(demo => {
      const state = demo.State || 'Unknown';
      stateDist[state] = (stateDist[state] || 0) + 1;
    });
    const topStates = Object.entries(stateDist)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([state, count]) => ({ state, count }));

    return {
      totalClaims,
      fraudulentClaims,
      fraudRate,
      totalAmount: totalAmount.toFixed(2),
      avgAmount,
      incidentCauses: Object.entries(incidentCauses).map(([name, value]) => ({ name, value })),
      claimTypes: Object.entries(claimTypes).map(([name, value]) => ({ name, value })),
      claimAreas: Object.entries(claimAreas).map(([name, value]) => ({ name, value })),
      genderDist: Object.entries(genderDist).map(([name, value]) => ({ name, value })),
      segmentDist: Object.entries(segmentDist).map(([name, value]) => ({ name, value })),
      topStates,
      totalCustomers: demographicsData.length
    };
  }, [claimsData, demographicsData]);

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899'];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-2xl font-semibold text-gray-700">Loading data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Insurance Claims & Customer Analytics Dashboard
        </h1>
        <p className="text-gray-600">
          Comprehensive analysis of insurance claims and customer demographics
        </p>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
          <div className="text-sm font-semibold text-gray-600 uppercase mb-2">Total Claims</div>
          <div className="text-3xl font-bold text-gray-800">{statistics.totalClaims?.toLocaleString()}</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-500">
          <div className="text-sm font-semibold text-gray-600 uppercase mb-2">Fraudulent Claims</div>
          <div className="text-3xl font-bold text-gray-800">{statistics.fraudulentClaims?.toLocaleString()}</div>
          <div className="text-sm text-red-600 mt-1">{statistics.fraudRate}% fraud rate</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <div className="text-sm font-semibold text-gray-600 uppercase mb-2">Total Amount</div>
          <div className="text-3xl font-bold text-gray-800">${(statistics.totalAmount / 1000000).toFixed(2)}M</div>
          <div className="text-sm text-gray-600 mt-1">Avg: ${statistics.avgAmount}</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
          <div className="text-sm font-semibold text-gray-600 uppercase mb-2">Total Customers</div>
          <div className="text-3xl font-bold text-gray-800">{statistics.totalCustomers?.toLocaleString()}</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Incident Causes */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Claims by Incident Cause</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statistics.incidentCauses}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Claim Types */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Claims by Type</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statistics.claimTypes}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statistics.claimTypes?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Claim Areas */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Claims by Area</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statistics.claimAreas}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="value" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gender Distribution */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Customer Gender Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statistics.genderDist}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statistics.genderDist?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Segments */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Customer Segments</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statistics.segmentDist}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="value" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top States */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Top 10 States by Customers</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statistics.topStates} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="state" type="category" stroke="#6b7280" width={50} />
              <Tooltip />
              <Bar dataKey="count" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <p className="text-gray-600">
          Dashboard created for Insurance Claims Analysis | Data includes {statistics.totalClaims} claims and {statistics.totalCustomers} customers
        </p>
      </div>
    </div>
  );
}

export default App;
