import React, { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import AlertPanel from './components/AlertPanel'
import EmotionAnalysis from './components/EmotionAnalysis'
import CameraFeed from './components/CameraFeed'
import { Activity, AlertTriangle, Brain, Camera, BarChart3 } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [stats, setStats] = useState({
    totalPassengers: 0,
    activeAlerts: 0,
    avgEmotionScore: 0,
    detectionAccuracy: 0
  })

  useEffect(() => {
    fetchStats()
    const interval = setInterval(fetchStats, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats')
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'cameras', label: 'Camera Feeds', icon: Camera },
    { id: 'emotions', label: 'Emotion Analysis', icon: Brain },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-500" />
            <h1 className="text-2xl font-bold">Airport Behavior Analysis</h1>
          </div>
          <div className="flex gap-6 text-sm">
            <div className="text-center">
              <p className="text-gray-400">Passengers</p>
              <p className="text-xl font-bold text-blue-400">{stats.totalPassengers}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400">Active Alerts</p>
              <p className="text-xl font-bold text-red-400">{stats.activeAlerts}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400">Emotion Score</p>
              <p className="text-xl font-bold text-green-400">{stats.avgEmotionScore}%</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400">Accuracy</p>
              <p className="text-xl font-bold text-purple-400">{stats.detectionAccuracy}%</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-gray-800 border-b border-gray-700 px-6">
        <div className="flex gap-2">
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-t-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </nav>

      <main className="p-6">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'cameras' && <CameraFeed />}
        {activeTab === 'emotions' && <EmotionAnalysis />}
        {activeTab === 'alerts' && <AlertPanel />}
      </main>
    </div>
  )
}

export default App
