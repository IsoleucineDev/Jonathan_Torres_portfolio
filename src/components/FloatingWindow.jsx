<<<<<<< HEAD
/*Para modificar si no te mola 
src es el link de la foto 
style es la posicion y tamaño (top, left, ect) 
zoom es cuanto se amplia la foto  
x y y son punto en porcetaje donde se crea el zoom  
*/
export default function FloatingWindow({name, src, style, zoom = 1, x = 50, y = 50}){
  return (
 	<div className="win" style={style}> 
	  <div className="win-bar">
		<span>{name}</span> 
		<span>x</span> 
	  </div>
	  <div className="win-view">
		<img
		  src={src}
		  alt=""
		  style={{
			transform:'scale(${zoom})',  
			transformOrigin: '${x}% ${y}%', 
		  }}
		/>
	  </div> 
 	</div>
=======
// name = título en la barra, src = foto, style = posición,
// zoom = ampliación, x/y = punto (en %) desde donde crece el zoom.
export default function FloatingWindow({ name, src, style, zoom = 1, x = 50, y = 50 }) {
  return (
    <div className="win" style={style}>
      <div className="win-bar">
        <span>{name}</span>
        <span>x</span>
      </div>
      {/* La vista recorta; la foto se amplía adentro de ella. */}
      <div className="win-view">
        <img
          src={src}
          alt=""
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: `${x}% ${y}%`,
          }}
        />
      </div>
    </div>
>>>>>>> hero-windows
  )
}
