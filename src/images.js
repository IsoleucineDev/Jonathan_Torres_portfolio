const files = import.meta.glob('./assets/images/*/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const cats = {}
Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .forEach(([path, url]) => {
    const cat = path.split('/')[3]
    ;(cats[cat] ||= []).push(url)
  })
