import productsData from './data/exsam.json'
import Header from './components/Header'
import Main from './components/Main'
import Foother from './components/Foother'
import gucciBag from './assets/547953_9C2ST_8746_001_082_0000_Light-Gucci-Savoy-medium-duffle-bag 1.png'
import cpuCooler from './assets/Frame 610.png'
import blackGamepad from './assets/GP11_PRD3 1.png'
import jacket from './assets/Frame 608.png'
import laptop from './assets/Frame 604.png'
import monitor from './assets/g27cq4-500x500 1.png'
import redGamepad from './assets/g92-2-500x500 1.png'
import keyboard from './assets/ak-900-01-500x500 1.png'
import dogFood from './assets/Frame 604 (1).png'
import camera from './assets/eos-250d-03-500x500 1.png'
import soccerCleats from './assets/Frame 608 (1).png'

const productImages = {
  1: gucciBag,
  2: cpuCooler,
  3: blackGamepad,
  4: jacket,
  5: laptop,
  6: monitor,
  7: redGamepad,
  8: keyboard,
  9: dogFood,
  10: camera,
  11: laptop,
  14: soccerCleats,
  15: blackGamepad,
  16: jacket,
}

const products = productsData.map((product) => ({
  ...product,
  img: productImages[product.id] ?? product.img,
}))

const App = () => {
  return (
    <div>
      <Header />
      <Main products={products} />
      <Foother />
    </div>
  )
}

export default App