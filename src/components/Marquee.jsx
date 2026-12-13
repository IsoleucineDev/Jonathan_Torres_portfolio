import { cats } from '../images'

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

}
