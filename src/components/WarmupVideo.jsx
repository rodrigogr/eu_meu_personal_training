import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Play, Pause, RotateCcw } from 'lucide-react'

export function WarmupVideo({ warmupItem, index }) {
  const [isPlaying, setIsPlaying] = useState(false)

  const handleVideoClick = (e) => {
    const video = e.target
    if (video.paused) {
      video.play()
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const handleVideoEnded = () => {
    setIsPlaying(false)
  }

  return (
    <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
      <div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
        {index + 1}
      </div>
      
      <div className="flex-1 space-y-3">
        <div>
          <p className="font-medium">{warmupItem.description}</p>
          {warmupItem.duration && (
            <p className="text-sm text-gray-600">⏱️ {warmupItem.duration}</p>
          )}
        </div>
        

      </div>
    </div>
  )
}
