import React, { useState, useEffect } from 'react'
import { Camera, Play, Pause, Maximize2, AlertTriangle } from 'lucide-react'

const CameraFeed = () => {
  const [cameras, setCameras] = useState([])
  const [selectedCamera, setSelectedCamera] = useState(null)

  useEffect(() => {
    generateCameras()
  }, [])

  const generateCameras = () => {
    const zones = ['Check-in Counter', 'Security Checkpoint', 'Gate A1', 'Gate A2', 'Gate B1', 'Baggage Claim', 'Arrivals Hall', 'Duty Free']
    const cameraData = zones.map((zone, index) => ({
      id: index + 1,
      name: zone,
      status: Math.random() > 0.1 ? 'online' : 'offline',
      resolution: '1080p',
      fps: 25,
      activeAlerts: Math.floor(Math.random() * 3),
      passengerCount: Math.floor(Math.random() * 50) + 10,
      lastDetection: new Date(Date.now() - Math.random() * 300000).toISOString()
    }))

    setCameras(cameraData)
    setSelectedCamera(cameraData[0])
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Live Feed - {selectedCamera?.name}</h3>
            <div className="flex gap-2">
              <button className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                <Play className="w-4 h-4" />
              </button>
              <button className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                <Pause className="w-4 h-4" />
              </button>
              <button className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative bg-gray-900 rounded-lg aspect-video flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
            <div className="relative z-10 text-center">
              <Camera className="w-16 h-16 mx-auto mb-4 text-gray-600" />
              <p className="text-gray-400">Simulated Video Feed</p>
              <p className="text-sm text-gray-500 mt-2">YOLOv8 Detection Active</p>
            </div>

            {selectedCamera?.activeAlerts > 0 && (
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {selectedCamera.activeAlerts} Active Alerts
              </div>
            )}

            <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded text-sm">
              {selectedCamera?.name} | {selectedCamera?.fps} FPS | {selectedCamera?.resolution}
            </div>

            <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded text-sm">
              Passengers: {selectedCamera?.passengerCount}
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Camera List</h3>
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {cameras.map(camera => (
              <button
                key={camera.id}
                onClick={() => setSelectedCamera(camera)}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  selectedCamera?.id === camera.id
                    ? 'bg-blue-600'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">{camera.name}</span>
                  <span className={`w-2 h-2 rounded-full ${
                    camera.status === 'online' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                </div>
                <div className="text-xs text-gray-300">
                  {camera.passengerCount} passengers | {camera.fps} FPS
                </div>
                {camera.activeAlerts > 0 && (
                  <div className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {camera.activeAlerts} alert{camera.activeAlerts > 1 ? 's' : ''}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Camera className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Online Cameras</p>
              <p className="text-xl font-bold text-green-400">{cameras.filter(c => c.status === 'online').length}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Total Alerts</p>
              <p className="text-xl font-bold text-red-400">{cameras.reduce((sum, c) => sum + c.activeAlerts, 0)}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Camera className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Avg FPS</p>
              <p className="text-xl font-bold text-blue-400">25</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Camera className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Total Passengers</p>
              <p className="text-xl font-bold text-purple-400">{cameras.reduce((sum, c) => sum + c.passengerCount, 0)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CameraFeed
