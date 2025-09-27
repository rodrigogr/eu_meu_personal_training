import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { TrendingUp, Calendar, Dumbbell, Target, Award, BarChart3 } from 'lucide-react'
import { workoutsData, getWeightHistory, getExerciseWeight } from '../data/workouts.js'

export function ProgressView() {
  const [progressData, setProgressData] = useState({})
  const [selectedWorkout, setSelectedWorkout] = useState('A')

  useEffect(() => {
    // Carrega dados de progresso para todos os exercícios
    const data = {}
    Object.values(workoutsData).forEach(workout => {
      if (workout.exercises && workout.exercises.length > 0) {
        data[workout.id] = workout.exercises.map(exercise => ({
          ...exercise,
          currentWeight: getExerciseWeight(exercise.id),
          history: getWeightHistory(exercise.id)
        }))
      }
    })
    setProgressData(data)
  }, [])

  const getWorkoutStats = (workoutId) => {
    const exercises = progressData[workoutId] || []
    const totalExercises = exercises.length
    const exercisesWithWeight = exercises.filter(ex => ex.currentWeight).length
    const totalSessions = Math.max(...exercises.map(ex => ex.history.length), 0)
    
    return {
      totalExercises,
      exercisesWithWeight,
      completionRate: totalExercises > 0 ? Math.round((exercisesWithWeight / totalExercises) * 100) : 0,
      totalSessions
    }
  }

  const getProgressTrend = (history) => {
    if (history.length < 2) return 'stable'
    
    const recent = history.slice(-2)
    const lastWeight = parseFloat(recent[1].weight.replace(/[^\d.]/g, ''))
    const previousWeight = parseFloat(recent[0].weight.replace(/[^\d.]/g, ''))
    
    if (lastWeight > previousWeight) return 'up'
    if (lastWeight < previousWeight) return 'down'
    return 'stable'
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'down':
        return <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
      default:
        return <TrendingUp className="w-4 h-4 text-gray-400" />
    }
  }

  const renderOverview = () => {
    const allWorkouts = Object.keys(progressData)
    const totalExercises = allWorkouts.reduce((sum, workoutId) => {
      return sum + (progressData[workoutId]?.length || 0)
    }, 0)
    
    const exercisesWithProgress = allWorkouts.reduce((sum, workoutId) => {
      return sum + (progressData[workoutId]?.filter(ex => ex.currentWeight).length || 0)
    }, 0)

    const totalSessions = allWorkouts.reduce((sum, workoutId) => {
      const maxSessions = Math.max(...(progressData[workoutId]?.map(ex => ex.history.length) || [0]))
      return sum + maxSessions
    }, 0)

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Exercícios</CardTitle>
              <Dumbbell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalExercises}</div>
              <p className="text-xs text-muted-foreground">
                {exercisesWithProgress} com progresso registrado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa de Conclusão</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {totalExercises > 0 ? Math.round((exercisesWithProgress / totalExercises) * 100) : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                Exercícios com carga definida
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sessões Totais</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSessions}</div>
              <p className="text-xs text-muted-foreground">
                Registros de treino salvos
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="w-5 h-5" />
              <span>Conquistas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {exercisesWithProgress > 0 && (
                <Badge variant="default" className="mr-2">
                  🎯 Primeiro registro de carga
                </Badge>
              )}
              {exercisesWithProgress >= 5 && (
                <Badge variant="default" className="mr-2">
                  💪 5 exercícios com progresso
                </Badge>
              )}
              {totalSessions >= 3 && (
                <Badge variant="default" className="mr-2">
                  🔥 3 sessões de treino
                </Badge>
              )}
              {exercisesWithProgress === 0 && (
                <p className="text-gray-500">Comece a registrar suas cargas para desbloquear conquistas!</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderWorkoutProgress = (workoutId) => {
    const exercises = progressData[workoutId] || []
    const workout = workoutsData[workoutId]
    const stats = getWorkoutStats(workoutId)

    if (exercises.length === 0) {
      return (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-gray-500">
              <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>Este treino ainda não foi implementado.</p>
            </div>
          </CardContent>
        </Card>
      )
    }

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span className={`w-8 h-8 rounded-full ${workout.color} flex items-center justify-center text-white text-sm font-bold`}>
                {workout.id}
              </span>
              <span>{workout.title}</span>
            </CardTitle>
            <CardDescription>{workout.subtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.totalExercises}</div>
                <div className="text-sm text-gray-600">Exercícios</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.exercisesWithWeight}</div>
                <div className="text-sm text-gray-600">Com Carga</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.completionRate}%</div>
                <div className="text-sm text-gray-600">Completo</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.totalSessions}</div>
                <div className="text-sm text-gray-600">Sessões</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {exercises.map((exercise, index) => {
            const trend = getProgressTrend(exercise.history)
            const lastSession = exercise.history[exercise.history.length - 1]
            
            return (
              <Card key={exercise.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <CardTitle className="text-base">{exercise.name}</CardTitle>
                        <CardDescription>{exercise.sets}</CardDescription>
                      </div>
                    </div>
                    {getTrendIcon(trend)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Carga Atual:</span>
                      <span className="font-medium">
                        {exercise.currentWeight || 'Não definida'}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Sessões:</span>
                      <span className="font-medium">{exercise.history.length}</span>
                    </div>
                    
                    {lastSession && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Última sessão:</span>
                        <span className="text-sm">
                          {new Date(lastSession.date).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    )}
                    
                    {exercise.history.length > 1 && (
                      <div className="mt-3 p-2 bg-gray-50 rounded">
                        <div className="text-xs text-gray-600 mb-1">Histórico recente:</div>
                        <div className="flex space-x-2 text-sm">
                          {exercise.history.slice(-3).map((entry, idx) => (
                            <span key={idx} className="bg-white px-2 py-1 rounded text-xs">
                              {entry.weight}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Progresso</h1>
        <p className="text-gray-600">Acompanhe sua evolução nos treinos</p>
      </div>

      <Tabs value={selectedWorkout} onValueChange={setSelectedWorkout}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Geral</TabsTrigger>
          <TabsTrigger value="A">Treino A</TabsTrigger>
          <TabsTrigger value="B">Treino B</TabsTrigger>
          <TabsTrigger value="C">Treino C</TabsTrigger>
          <TabsTrigger value="D">Treino D</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-6">
          {renderOverview()}
        </TabsContent>
        
        <TabsContent value="A" className="mt-6">
          {renderWorkoutProgress('A')}
        </TabsContent>
        
        <TabsContent value="B" className="mt-6">
          {renderWorkoutProgress('B')}
        </TabsContent>
        
        <TabsContent value="C" className="mt-6">
          {renderWorkoutProgress('C')}
        </TabsContent>
        
        <TabsContent value="D" className="mt-6">
          {renderWorkoutProgress('D')}
        </TabsContent>
      </Tabs>
    </div>
  )
}
