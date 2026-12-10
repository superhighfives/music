// The screenshot viewer: a click on any a.shot opens the whole image in a dialog, with a caption and a
// magnifier, and ← → move between the page's screenshots (unless the link is data-single). Used by
// production steps and /plugins cards.
// One viewer for the whole page, built on first use.
let viewer: HTMLDialogElement | undefined
let shots: HTMLAnchorElement[] = []
let index = 0
const ZOOM = 2

function build() {
  const dialog = document.createElement('dialog')
  dialog.className = 'viewer'
  dialog.setAttribute('aria-label', 'Screenshot')
  dialog.innerHTML = `
    <figure><img alt="" /><figcaption><span class="n"></span><div class="t"></div></figcaption></figure>
    <button type="button" class="prev" aria-label="Previous screenshot">←</button>
    <button type="button" class="next" aria-label="Next screenshot">→</button>
    <button type="button" class="close" aria-label="Close">×</button>`
  dialog.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('button') : null
    if (button?.classList.contains('prev')) return show(index - 1)
    if (button?.classList.contains('next')) return show(index + 1)
    if (event.target instanceof Element && event.target.closest('figcaption')) return
    dialog.close()
  })
  // A magnifier that follows the pointer over the image, on devices with a mouse or trackpad.
  const lens = document.createElement('div')
  lens.className = 'lens'
  lens.hidden = true
  dialog.append(lens)
  dialog.addEventListener('pointermove', (event) => {
    const image = event.target instanceof HTMLImageElement ? event.target : null
    lens.hidden = !image || event.pointerType !== 'mouse' || !matchMedia('(hover: hover)').matches
    if (!image || lens.hidden) return
    const box = image.getBoundingClientRect()
    const radius = lens.offsetWidth / 2
    const x = (event.clientX - box.left) * ZOOM - radius
    const y = (event.clientY - box.top) * ZOOM - radius
    lens.style.translate = `${event.clientX - radius}px ${event.clientY - radius}px`
    lens.style.backgroundImage = `url("${image.currentSrc}")`
    lens.style.backgroundSize = `${box.width * ZOOM}px ${box.height * ZOOM}px`
    lens.style.backgroundPosition = `${-x}px ${-y}px`
  })
  dialog.addEventListener('pointerleave', () => (lens.hidden = true))
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1)
    if (event.key === 'ArrowRight') show(index + 1)
  })
  document.body.append(dialog)
  return dialog
}

function show(to: number) {
  if (!viewer || to < 0 || to >= shots.length) return
  index = to
  viewer.querySelector<HTMLElement>('.lens')?.toggleAttribute('hidden', true)
  const link = shots[index]
  const source = link.querySelector('img')
  const image = viewer.querySelector('figure img')
  if (image instanceof HTMLImageElement && source) {
    // Every screenshot is captured at 2×, so half its pixel size is 100%: shown no larger than that, it
    // stays sharp and life-size, and only shrinks to fit a smaller window.
    const fit = () => (image.style.maxWidth = `min(100%, ${image.naturalWidth / 2}px)`)
    image.onload = fit
    image.src = link.href
    image.alt = source.alt
    image.width = Number(source.getAttribute('width'))
    image.height = Number(source.getAttribute('height'))
    if (image.complete && image.naturalWidth) fit()
  }
  // The caption is the step's own text; outside a step, such as on a /plugins card, the image's alt text.
  const step = link.closest('li:not(.card)')?.querySelector(':scope > div')
  const text = viewer.querySelector('.t')
  text?.replaceChildren(step ? step.cloneNode(true) : document.createTextNode(source?.alt ?? ''))
  const n = viewer.querySelector('.n')
  if (n) n.textContent = `${String(index + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')}`
  const prev = viewer.querySelector('.prev')
  const next = viewer.querySelector('.next')
  if (prev instanceof HTMLButtonElement) prev.disabled = index === 0
  if (next instanceof HTMLButtonElement) next.disabled = index === shots.length - 1
}

document.addEventListener('click', (event) => {
  const link = event.target instanceof Element && event.target.closest('a.shot')
  if (!(link instanceof HTMLAnchorElement) || event.metaKey || event.ctrlKey || event.shiftKey) return
  event.preventDefault()
  // A link marked data-single, such as a /plugins card's, opens on its own: no arrows or count.
  const single = link.hasAttribute('data-single')
  shots = single ? [link] : [...document.querySelectorAll<HTMLAnchorElement>('a.shot')]
  viewer ??= build()
  show(shots.indexOf(link))
  viewer.classList.toggle('single', single)
  viewer.showModal()
})
