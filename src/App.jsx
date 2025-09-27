import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Dumbbell, Home, Calendar, TrendingUp, User, Clock, Flame } from 'lucide-react'
import { ExerciseCard } from './components/ExerciseCard.jsx'
import { ProgressView } from './components/ProgressView.jsx'
import { WarmupVideo } from './components/WarmupVideo.jsx'
import { workoutsData } from './data/workouts.js'
import './App.css'
import './styles/mobile.css'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [selectedWorkout, setSelectedWorkout] = useState(null)

  const workouts = Object.values(workoutsData).map(workout => ({
    ...workout,
    exercises: workout.exercises?.length || 0
  }))

  const renderHome = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Eu Meu Personal Training</h1>
        <p className="text-gray-600">Sua rotina de treinos ABCD personalizada</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {workouts.map((workout) => (
          <Card 
            key={workout.id} 
            className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
            onClick={() => workout.exercises > 0 && setSelectedWorkout(workout)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-full ${workout.color} flex items-center justify-center text-white text-xl font-bold`}>
                    {workout.id}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{workout.title}</CardTitle>
                    <CardDescription>{workout.subtitle}</CardDescription>
                  </div>
                </div>
                <span className="text-2xl">{workout.emoji}</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <Badge variant={workout.exercises > 0 ? "default" : "secondary"}>
                  {workout.exercises > 0 ? `${workout.exercises} exercícios` : 'Em breve'}
                </Badge>
                {workout.exercises > 0 && (
                  <Button variant="ghost" size="sm">
                    Iniciar →
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-blue-900">
            <TrendingUp className="w-5 h-5" />
            <span>Progresso</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-800">Acompanhe sua evolução e registre suas cargas para cada exercício.</p>
        </CardContent>
      </Card>
    </div>
  )

  const renderWarmup = (warmup) => (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-orange-700">
          <Flame className="w-5 h-5" />
          <span>Aquecimento</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {warmup.map((item, index) => (
            <WarmupVideo key={item.id} warmupItem={item} index={index} />
          ))}
        </div>
      </CardContent>
    </Card>
  )

  const renderCooldown = (cooldown) => (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-blue-700">
          <span>🧘</span>
          <span>Alongamento</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="p-3 bg-blue-50 rounded-lg">
          <p className="font-medium">{cooldown.description}</p>
          {cooldown.duration && (
            <p className="text-sm text-gray-600 flex items-center space-x-1 mt-1">
              <Clock className="w-3 h-3" />
              <span>{cooldown.duration}</span>
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )

  const renderWorkout = () => {
    const workout = workoutsData[selectedWorkout.id]
    
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedWorkout(null)}
            className="p-2"
          >
            ← Voltar
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {selectedWorkout?.emoji} {selectedWorkout?.title}
            </h1>
            <p className="text-gray-600">{selectedWorkout?.subtitle}</p>
          </div>
        </div>

        {/* Aquecimento */}
        {workout.warmup && renderWarmup(workout.warmup)}

        {/* Exercícios principais */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Dumbbell className="w-5 h-5" />
              <span>Exercícios Principais</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {workout.exercises.map((exercise, index) => (
              <ExerciseCard 
                key={exercise.id} 
                exercise={exercise} 
                exerciseNumber={index + 1}
              />
            ))}
          </CardContent>
        </Card>

        {/* Alongamento */}
        {workout.cooldown && renderCooldown(workout.cooldown)}
      </div>
    )
  }

  const renderBottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around items-center max-w-md mx-auto">
        <Button
          variant={currentView === 'home' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => {
            setCurrentView('home')
            setSelectedWorkout(null)
          }}
          className="flex flex-col items-center space-y-1 h-auto py-2"
        >
          <Home className="w-4 h-4" />
          <span className="text-xs">Início</span>
        </Button>
        
        <Button
          variant={currentView === 'workouts' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setCurrentView('workouts')}
          className="flex flex-col items-center space-y-1 h-auto py-2"
        >
          <Calendar className="w-4 h-4" />
          <span className="text-xs">Treinos</span>
        </Button>
        
        <Button
          variant={currentView === 'progress' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setCurrentView('progress')}
          className="flex flex-col items-center space-y-1 h-auto py-2"
        >
          <TrendingUp className="w-4 h-4" />
          <span className="text-xs">Progresso</span>
        </Button>
        
        <Button
          variant={currentView === 'profile' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setCurrentView('profile')}
          className="flex flex-col items-center space-y-1 h-auto py-2"
        >
          <User className="w-4 h-4" />
          <span className="text-xs">Perfil</span>
        </Button>
      </div>
    </div>
  )

  const renderCurrentView = () => {
    if (selectedWorkout) return renderWorkout()
    
    switch (currentView) {
      case 'progress':
        return <ProgressView />
      case 'workouts':
        return renderHome() // Por enquanto, mostra a mesma tela inicial
      case 'profile':
        return (
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold">Perfil</h1>
            <p className="text-gray-600">Funcionalidade em desenvolvimento</p>
          </div>
        )
      default:
        return renderHome()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6 pb-20">
        {renderCurrentView()}
      </div>
      {renderBottomNav()}
    </div>
  )
}

export default App
