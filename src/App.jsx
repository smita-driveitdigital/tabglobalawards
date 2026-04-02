import './App.css'
import AboutAwards from './pages/AboutAwards/AboutAwards'
import ArticlesTabs from './pages/Articles/ArticlesTabs'
import Awards from './pages/Awards/Awards'
import Navbar from './Component/Navbar/Navbar'
import AwardsSection from './Component/AwardsSection/AwardsSection'
import UpcomingEvents from './Component/UpcomingEvents/UpcomingEvents'
import Publication from './Component/Publication/Publication'
import MainSlider from './Component/MainSlider/MainSlider'


function App() {  
  

  return (
    <>
     <MainSlider/>   
      <Navbar/>
      <AwardsSection/>
      <UpcomingEvents/>
      <Publication/>
      {/* <AboutAwards/>
      <ArticlesTabs/>
      <Awards/> */}
    </>
  )
}


export default App
