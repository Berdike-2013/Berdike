import React from 'react'
import Category from './components/Category'
import Header from './components/header'
import Ads from './components/Ads'
import Pizza from './components/Pizza'
import Sushi from './components/sushi'
import Footer from './components/footer'
function App() {
  return (
    <div>
      <Header />
      <Category />
      <Ads />
      <Pizza />
      <Sushi />
      <Footer />
    </div>
  )
}

export default App
