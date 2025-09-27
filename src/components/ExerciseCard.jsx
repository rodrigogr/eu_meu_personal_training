import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Clock, Dumbbell, TrendingUp, Save } from 'lucide-react'
import { getExerciseWeight, setExerciseWeight, addWeightHistory, getWeightHistory } from '../data/workouts.js'

export function ExerciseCard({ exercise, exerciseNumber }) {
  const [weight, setWeight] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [history, setHistory] = useState([])

  useEffect(() => {
    // Carrega peso salvo e histórico
    const savedWeight = getExerciseWeight(exercise.id)
    const exerciseHistory = getWeightHistory(exercise.id)
    setWeight(savedWeight)
    setHistory(exerciseHistory)
  }, [exercise.id])

  const handleSaveWeight = () => {
    if (weight.trim()) {
      setExerciseWeight(exercise.id, weight)
      addWeightHistory(exercise.id, weight)
      setHistory(getWeightHistory(exercise.id))
      setIsEditing(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSaveWeight()
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'peito':
        return 'bg-red-100 text-red-800'
      case 'ombros':
        return 'bg-orange-100 text-orange-800'
      case 'costas':
        return 'bg-blue-100 text-blue-800'
      case 'pernas':
        return 'bg-green-100 text-green-800'
      case 'bracos':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getLastWorkout = () => {
    if (history.length > 1) {
      return history[history.length - 2]
    }
    return null
  }

  const lastWorkout = getLastWorkout()

  return (
    <Card className="mb-4 hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                {exerciseNumber}
              </div>
              <CardTitle className="text-lg">{exercise.name}</CardTitle>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge variant="outline" className="flex items-center space-x-1">
                <Dumbbell className="w-3 h-3" />
                <span>{exercise.sets}</span>
              </Badge>
              
              <Badge variant="outline" className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{exercise.rest}</span>
              </Badge>
              
              {exercise.category && (
                <Badge className={getCategoryColor(exercise.category)}>
                  {exercise.category}
                </Badge>
              )}
            </div>

            {exercise.notes && (
              <p className="text-sm text-gray-600 italic">💡 {exercise.notes}</p>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {/* Campo de carga */}
          <div className="flex items-center space-x-2">
            <Label htmlFor={`weight-${exercise.id}`} className="text-sm font-medium min-w-[60px]">
              Carga:
            </Label>
            
            {isEditing ? (
              <div className="flex items-center space-x-2 flex-1">
                <Input
                  id={`weight-${exercise.id}`}
                  type="text"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ex: 80kg"
                  className="flex-1"
                  autoFocus
                />
                <Button size="sm" onClick={handleSaveWeight} className="px-3">
                  <Save className="w-4 h-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => {
                    setIsEditing(false)
                    setWeight(getExerciseWeight(exercise.id))
                  }}
                  className="px-3"
                >
                  ✕
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2 flex-1">
                <div 
                  className="flex-1 p-2 border rounded-md cursor-pointer hover:bg-gray-50 min-h-[40px] flex items-center"
                  onClick={() => setIsEditing(true)}
                >
                  {weight ? (
                    <span className="font-medium">{weight}</span>
                  ) : (
                    <span className="text-gray-400">Clique para adicionar carga</span>
                  )}
                </div>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => setIsEditing(true)}
                  className="px-3"
                >
                  ✏️
                </Button>
              </div>
            )}
          </div>

          {/* Histórico da última sessão */}
          {lastWorkout && (
            <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 p-2 rounded">
              <TrendingUp className="w-4 h-4" />
              <span>
                Última sessão: <strong>{lastWorkout.weight}</strong>
                <span className="ml-2 text-xs">
                  ({new Date(lastWorkout.date).toLocaleDateString('pt-BR')})
                </span>
              </span>
            </div>
          )}

          {/* Vídeo do exercício */}
          {exercise.videoUrl ? (
            <div className="bg-gray-100 rounded-lg overflow-hidden">
              <video 
                className="w-full h-48 object-cover"
                controls
                loop
                muted
                playsInline
              >
                <source src={exercise.videoUrl} type="video/mp4" />
                Seu navegador não suporta vídeos.
              </video>
            </div>
          ) : (
            <div className="bg-gray-100 rounded-lg p-4 text-center text-gray-500">
              <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-2 flex items-center justify-center">
                🎬
              </div>
              <p className="text-sm">Vídeo do exercício em breve</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
