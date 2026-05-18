import React, { useState, useEffect } from 'react'
import { AlertTriangle, Clock, MapPin, CheckCircle, XCircle } from 'lucide-react'

const AlertPanel = () => {
  const [alerts, setAlerts] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    generateAlerts()
  }, [])

  const generateAlerts = () => {
    const alertTypes = [
      { type: 'suspicious_behavior', severity: 'high', icon: AlertTriangle, color: 'red' },
      { type: 'crowd_congestion', severity: 'medium', icon: Clock, color: 'yellow' },
      { type: 'unattended_bag', severity: 'high', icon: MapPin, color: 'red' },
      { type: 'aggressive_behavior', severity: 'critical', icon: XCircle, color: 'red' },
      { type: 'loitering', severity: 'low', icon: Clock, color: 'blue' }
    ]

    const zones = ['Check-in', 'Security', 'Gate A', 'Gate B', 'Baggage Claim', 'Arrivals']
    const generatedAlerts = []

    for (let i = 0; i < 15; i++) {
      const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)]
      generatedAlerts.push({
        id: i + 1,
        type: alertType.type,
        severity: alertType.severity,
        zone: zones[Math.floor(Math.random() * zones.length)],
        timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
        description: getDescription(alertType.type),
        status: Math.random() > 0.3 ? 'active' : 'resolved',
        confidence: (Math.random() * 20 + 80).toFixed(1)
      })
    }

    setAlerts(generatedAlerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)))
  }

  const getDescription = (type) => {
    const descriptions = {
      suspicious_behavior: 'Unusual movement patterns detected',
      crowd_congestion: 'Density threshold exceeded in area',
      unattended_bag: 'Unattended object detected for >5 minutes',
      aggressive_behavior: 'Aggressive gestures or posture detected',
      loitering: 'Extended stationary behavior detected'
    }
    return descriptions[type] || 'Unknown behavior detected'
  }

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.status === filter)

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-600'
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
        >
          All Alerts
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-4 py-2 rounded-lg ${filter === 'active' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter('resolved')}
          className={`px-4 py-2 rounded-lg ${filter === 'resolved' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
        >
          Resolved
        </button>
      </div>

      <div className="space-y-4">
        {filteredAlerts.map(alert => (
          <div key={alert.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(alert.severity)}`}>
                    {alert.severity.toUpperCase()}
                  </span>
                  <span className="text-gray-400 text-sm">{alert.zone}</span>
                  <span className="text-gray-500 text-sm">
                    {new Date(alert.timestamp).toLocaleString()}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{alert.type.replace('_', ' ').toUpperCase()}</h3>
                <p className="text-gray-300 mb-3">{alert.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-400">Confidence: <span className="text-green-400">{alert.confidence}%</span></span>
                  <span className={`flex items-center gap-1 ${alert.status === 'active' ? 'text-red-400' : 'text-green-400'}`}>
                    {alert.status === 'active' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                    {alert.status.toUpperCase()}
                  </span>
                </div>
              </div>
              {alert.status === 'active' && (
                <button className="ml-4 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm">
                  Resolve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AlertPanel
