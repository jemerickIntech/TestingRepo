import { supabase } from './lib/supabase'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'

function App() {
  const handleEmailSubmit = async (email: string) => {
    const { error } = await supabase
      .from('email_subscribers')
      .insert([{ email, status: 'active' }])

    if (error) {
      if (error.code === '23505') {
        throw new Error('This email is already subscribed!')
      }
      throw new Error('Failed to subscribe. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Hero onEmailSubmit={handleEmailSubmit} />
      <Features />
      <Footer />
    </div>
  )
}

export default App
