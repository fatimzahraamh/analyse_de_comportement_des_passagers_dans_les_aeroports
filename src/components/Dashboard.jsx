import React, { useState, useEffect } from 'react'
import { TrendingUp, Users, AlertCircle, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const Dashboard = () => {
  const [passengerData, setPassengerData] = useState([])
  const [incidentData, setIncidentData] = useState([])
  const [zoneData, setZoneData] = useState([])

  useEffect(() => {
    generateSyntheticData()
  }, [])

  const generateSyntheticData = () => {
    const hours = Array.from({ length: 24 }, (_, i) => ({
      hour: `${i}:00`,
      passengers: Math.floor(Math.random() * 500) + 100,
      incidents: Math.floor(Math.random() * 10)
    }))

    const zones = [
      { name: 'Check-in', passengers: Math.floor(Math.random() * 200) + 50, incidents: Math.floor(Math.random() * 5) },
      { name: 'Security', passengers: Math.floor(Math.random() * 150) + 30, incidents: Math.floor(Math.random() * 8) },
      { name: 'Gate A', passengers: Math.floor(Math.random() * 100) + 20, incidents: Math.floor(Math.random() * 3) },
      { name: 'Gate B', passengers: Math.floor(Math.random() * 100) + 20, incidents: Math.floor(Math.random() * 3) },
      { name: 'Baggage', passengers: Math.floor(Math.random() * 120) + 40, incidents: Math.floor(Math.random() * 4) },
      { name: 'Arrivals', passengers: Math.floor(Math.random() * 180) + 60, incidents: Math.floor(Math.random() * 6) }
    ]

    setPassengerData(hours)
    setIncidentData(hours)
    setZoneData(zones)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Passengers</p>
              <p className="text-3xl font-bold text-blue-400">2,847</p>
            </div>
            <Users className="w-10 h-10 text-blue-500" />
          </div>
          <p className="text-green-400 text-sm mt-2">+12.5% from yesterday</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Alerts</p>
              <p className="text-3xl font-bold text-red-400">7</p>
            </div>
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <p className="text-yellow-400 text-sm mt-2">3 require attention</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Detection Rate</p>
              <p className="text-3xl font-bold text-green-400">88.5%</p>
            </div>
            <Activity className="w-10 h-10 text-green-500" />
          </div>
          <p className="text-green-400 text-sm mt-2">Above target (85%)</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Processing Speed</p>
              <p className="text-3xl font-bold text-purple-400">25 FPS</p>
            </div>
            <TrendingUp className="w-10 h-10 text-purple-500" />
          </div>
          <p className="text-green-400 text-sm mt-2">Real-time processing</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Passenger Flow (24h)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={passengerData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="hour" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
              />
              <Line type="monotone" dataKey="passengers" stroke="#3B82F6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Incidents by Zone</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={zoneData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
              />
              <Bar dataKey="incidents" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">AI Analysis Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-blue-400 mb-2">Behavior Patterns</h4>
            <p className="text-sm text-gray-300">
              Normal passenger flow detected in 85% of zones. Elevated activity in Security checkpoint area.
            </p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-green-400 mb-2">Emotion Analysis</h4>
            <p className="text-sm text-gray-300">
              Average stress level: 32%. Peak stress detected during morning rush (7-9 AM).
            </p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-400 mb-2">Recommendations</h4>
            <p className="text-sm text-gray-300">
              Consider increasing security staff at Gate B. Monitor baggage claim area for congestion.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
