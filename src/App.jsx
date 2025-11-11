import Header from './Compontnts/Header'
import MainSection from './Compontnts/MainSection'
import Advertisement from './Compontnts/Advertisement';
import Plan from './Compontnts/Plan';
import Map from './Compontnts/Map';
import Subscribe from './Compontnts/Subscribe';
import Footer from './Compontnts/Footer';
import { TestimonialCarousel } from '../src/Compontnts/TestimonialCarousel';
import { useState } from 'react'


export default function App() {
    const [hidden, setHidden] = useState(false); 
  
  return (
    <>
      <Header hidden={hidden} setHidden={setHidden} />
      <MainSection hidden={hidden} setHidden={setHidden} />
      <Advertisement />
      <Plan />
      <Map />
      <TestimonialCarousel />
      <Subscribe />
      <Footer />
    </>
  )
}