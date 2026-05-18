import React, { useState, useEffect } from 'react'
import { Smile, Frown, Meh, Angry, Heart, Zap } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

const EmotionAnalysis = () => {
  const [emotionData, setEmotionData] = useState([])
  const [zoneEmotions, setZoneEmotions] = useState([])
  const [selectedZone, setSelectedZone] = useState('all')

  useEffect(() => {
    generateEmotionData()
  }, [])

  const generateEmotionData = () => {
    const emotions = [
      { name: 'Happy', value: Math.floor(Math.random() * 30) + 20, color: '#10B981', icon: Smile },
      { name: 'Neutral', value: Math.floor(Math.random() * 25) + 25, color: '#6B7280', icon: Meh },
      { name: 'Sad', value: Math.floor(Math.random() * 15) + 5, color: '#3B82F6', icon: Frown },
      { name: 'Angry', value: Math.floor(Math.random() * 10) + 2, color: '#EF4444', icon: Angry },
      { name: 'Fear', value: Math.floor(Math.random() * 8) + 2, color: '#8B5CF6', icon: Heart },
      { name: 'Surprise', value: Math.floor(Math.random() * 12) + 5, color: '#F59E0B', icon: Zap }
    ]

    const zones = ['Check-in', 'Security', 'Gate A', 'Gate B', 'Baggage', 'Arrivals']
    const zoneData = zones.map(zone => ({
      zone,
      happy: Math.floor(Math.random() * 40) + 20,
      neutral: Math.floor(Math.random() * 30) + 20,
      stress: Math.floor(Math.random() * 25) + 10
    }))

    setEmotionData(emotions)
    setZoneEmotions(zoneData)
  }

  const filteredZoneData = selectedZone === 'all' 
    ? zoneEmotions 
    : zoneEmotions.filter(z => z.zone === selectedZone)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Overall Emotion Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={emotionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {emotionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Emotion Breakdown</h3>
          <div className="space-y-3">
            {emotionData.map(emotion => {
              const Icon = emotion.icon
              return (
                <div key={emotion.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: emotion.color + '20' }}>
                      <Icon className="w-5 h-5" style={{ color: emotion.color }} />
                    </div>
                    <span className="font-medium">{emotion.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all"
                        style={{ width: `${emotion.value}%`, backgroundColor: emotion.color }}
                      />
                    </div>
                    <span className="text-sm text-gray-400 w-12">{emotion.value}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Emotions by Zone</h3>
          <select 
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-sm"
          >
            <option value="all">All Zones</option>
            {zoneEmotions.map(zone => (
              <option key={zone.zone} value={zone.zone}>{zone.zone}</option>
            ))}
          </select>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={filteredZoneData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="zone" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
            />
            <Bar dataKey="happy" stackId="a" fill="#10B981" name="Happy" />
            <Bar dataKey="neutral" stackId="a" fill="#6B7280" name="Neutral" />
            <Bar dataKey="stress" stackId="a" fill="#EF4444" name="Stress" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">AI Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-blue-400 mb-2">Stress Hotspots</h4>
            <p className="text-sm text-gray-300">
              Security checkpoint shows highest stress levels (45%). Consider implementing queue management system.
            </p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-green-400 mb-2">Positive Zones</h4>
            <p className="text-sm text-gray-300">
              Gate areas maintain highest positive emotions (65% happy). Good passenger experience indicators.
            </p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-400 mb-2">Time-based Patterns</h4>
            <p className="text-sm text-gray-300">
              Stress peaks during 6-8 AM and 4-6 PM. Aligns with flight departure schedules.
            </p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-purple-400 mb-2">Recommendations</h4>
            <p className="text-sm text-gray-300">
              Deploy additional staff during peak hours. Consider entertainment in waiting areas.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmotionAnalysis
