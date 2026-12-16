import { cats } from '../images'
import FloatingWindow from './FloatingWindow'

<<<<<<< HEAD
export default function Hero() {
  const photo = cats.cosplay[0]

  // Una lista de ventanas. Cada objeto describe una:
  // name = título, zoom/x/y = qué recorte se ve, pos = dónde está en el escenario.
  const windows = [
    { name: 'IMG_0001.jpg', zoom: 2.5, x: 50, y: 15, pos: { top: '20%', left: '8%' } },
    { name: 'IMG_0002.jpg', zoom: 3,   x: 50, y: 55, pos: { top: '45%', left: '60%' } },
    { name: 'IMG_0003.jpg', zoom: 2,   x: 30, y: 80, pos: { top: '10%', right: '6%' } },
    { name: 'IMG_0004.jpg', zoom: 3.5, x: 70, y: 30, pos: { bottom: '8%', left: '22%' } },
  ]

  return (
    <section id="home" className="stage">
      <img className="center" src={photo} alt="" />

      {/* Una ventana por cada objeto de la lista. */}
      {windows.map((w) => (
=======
// Cada objeto describe una ventana: título, recorte (zoom, x, y) y posición.
const WINDOWS = [
  { name: 'IMG_0001.jpg', zoom: 2.5, x: 50, y: 15, pos: { top: '20%', left: '8%', zIndex: 2 } },
  { name: 'IMG_0002.jpg', zoom: 3,   x: 50, y: 55, pos: { top: '45%', left: '60%', zIndex: 3 } },
  { name: 'IMG_0003.jpg', zoom: 2,   x: 30, y: 80, pos: { top: '10%', right: '6%', zIndex: 1 } },
  { name: 'IMG_0004.jpg', zoom: 3.5, x: 70, y: 30, pos: { bottom: '8%', left: '22%', zIndex: 2 } },
]

export default function Hero() {
  // Si la carpeta está vacía, photo queda undefined y no se rompe nada.
  const photo = (cats.cosplay || [])[0]

  return (
    <section id="home" className="stage">
      {photo && <img className="center" src={photo} alt="" />}

      {photo && WINDOWS.map((w) => (
>>>>>>> hero-windows
        <FloatingWindow
          key={w.name}
          name={w.name}
          src={photo}
          zoom={w.zoom}
          x={w.x}
          y={w.y}
          style={w.pos}
        />
      ))}
    </section>
  )
}
