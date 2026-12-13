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
  )
}
