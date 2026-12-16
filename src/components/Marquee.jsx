import { cats } from '../images'

<<<<<<< HEAD
export default function Marquee(){
	const fotos = cats.producto 

	return(
		<div className="viewport">
			<div className="track">
				{[...photos, ...photos].map((src, i) => (
					<img key={i} src={src} alt="" />
				))}
			</div>
		</div>
	)

=======
export default function Marquee() {
  const photos = cats.producto || []

  return (
    // viewport = ventana quieta que recorta; track = tira que se mueve.
    <div className="viewport">
      <div className="track">
        {/* Fotos duplicadas para que el loop no tenga salto. */}
        {[...photos, ...photos].map((src, i) => (
          <img key={i} src={src} alt="" />
        ))}
      </div>
    </div>
  )
>>>>>>> hero-windows
}
