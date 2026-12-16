// Dibuja el texto dos veces, una encima de otra. Al pasar el mouse
// por el enlace padre, las dos suben y la segunda queda a la vista.
export default function Roll({ children }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}
