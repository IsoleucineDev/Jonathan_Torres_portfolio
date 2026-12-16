// "**" busca fotos en cualquier nivel de subcarpetas.
const files = import.meta.glob('./assets/images/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// cats.cosplay     = todas las fotos de la categoría, en una lista plana
// sessions.cosplay = lista de sesiones: [{ id, photos: [...] }, ...]
export const cats = {}
export const sessions = {}

Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .forEach(([path, url]) => {
    // './assets/images/cosplay/boom-mania/01.jpg'.split('/')
    // -> ['.', 'assets', 'images', 'cosplay', 'boom-mania', '01.jpg']
    const parts = path.split('/')
    const cat = parts[3]
    // Subcarpeta = nombre de la sesión. Foto suelta = sesión de 1 foto.
    const id = parts[4]

    ;(cats[cat] ||= []).push(url)

    const list = (sessions[cat] ||= [])
    let session = list.find((s) => s.id === id)
    if (!session) {
      session = { id, photos: [] }
      list.push(session)
    }
    session.photos.push(url)
  })
