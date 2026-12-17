// "**" busca fotos en cualquier nivel de subcarpetas.
const files = import.meta.glob('./assets/images/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const thumbFiles = import.meta.glob('./assets/thumbs/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const thumbByRel = {}
for (const [path, url] of Object.entries(thumbFiles)) {
  // './assets/thumbs/moda-editorial/gyaru 43.jpg.webp' -> 'moda-editorial/gyaru 43.jpg'
  const rel = path.replace('./assets/thumbs/', '').replace(/\.webp$/i, '')
  thumbByRel[rel] = url
}

const PREFIX_GROUPS = [
  ['merkadita', /^merkadita/i],
  ['boom-mania', /^boom[_ -]?mania/i],
  ['desfile', /^desfile/i],
  ['canchas', /^canchas/i],
  ['gyaru', /^gyaru/i],
  ['pachanga', /^pachanga/i],
  ['gym', /^gym/i],
  ['producto', /^jonathan/i],
]

function inferSessionId(filename) {
  for (const [id, re] of PREFIX_GROUPS) {
    if (re.test(filename)) return id
  }
  return filename.replace(/\.[^.]+$/, '')
}

// cats.cosplay     = todas las fotos (urls) de la categoría, en una lista plana
// covers.cosplay   = { url, thumb } de portada optimizada para tarjetas y loader
// sessions.cosplay = lista de subsecciones: [{ id, photos: [{ url, thumb, name }, ...] }, ...]
export const cats = {}
export const covers = {}
export const sessions = {}

Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .forEach(([path, url]) => {
    // './assets/images/cosplay/boom-mania/01.jpg'.split('/')
    // -> ['.', 'assets', 'images', 'cosplay', 'boom-mania', '01.jpg']
    const parts = path.split('/')
    const cat = parts[3]
    const name = parts[parts.length - 1]
    const rel = path.replace('./assets/images/', '')
    const thumb = thumbByRel[rel] || url
    // Subcarpeta = nombre de la subsección; si es archivo suelto, se agrupa por prefijo.
    const id = parts.length > 5 ? parts[4] : inferSessionId(name)

    ;(cats[cat] ||= []).push(url)
    if (!covers[cat]) covers[cat] = { url, thumb }

    const list = (sessions[cat] ||= [])
    let session = list.find((s) => s.id === id)
    if (!session) {
      session = { id, photos: [] }
      list.push(session)
    }
    session.photos.push({ url, thumb, name })
  })
