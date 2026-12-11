// beam 演算法移植自 boring-avatars（MIT）；原本使用的 source.boringavatars.com 服務已停擺，改為本地產生
export const AVATAR_PALETTES = {
  user: ['#ffabab', '#ffdaab', '#ddffab', '#abe4ff', '#d9abff'],
  notify: ['#ffad08', '#edd75a', '#73b06f', '#0c8f8f', '#405059'],
  guest: ['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51']
}

const SIZE = 36

const hashCode = (name) => {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i)
    hash &= hash
  }
  return Math.abs(hash)
}

const getDigit = (number, ntn) => Math.floor((number / Math.pow(10, ntn)) % 10)

const getBoolean = (number, ntn) => !(getDigit(number, ntn) % 2)

const getUnit = (number, range, index) => {
  const value = number % range
  return index && getDigit(number, index) % 2 === 0 ? -value : value
}

const getContrast = (hex) => {
  const c = hex.replace('#', '')
  const yiq = (parseInt(c.substr(0, 2), 16) * 299 + parseInt(c.substr(2, 2), 16) * 587 + parseInt(c.substr(4, 2), 16) * 114) / 1000
  return yiq >= 128 ? '#000000' : '#FFFFFF'
}

const buildBeamSvg = (name, colors) => {
  const n = hashCode(name)
  const wrapperColor = colors[n % colors.length]
  const backgroundColor = colors[(n + 13) % colors.length]
  const faceColor = getContrast(wrapperColor)
  const preTX = getUnit(n, 10, 1)
  const wrapperTranslateX = preTX < 5 ? preTX + SIZE / 9 : preTX
  const preTY = getUnit(n, 10, 2)
  const wrapperTranslateY = preTY < 5 ? preTY + SIZE / 9 : preTY
  const wrapperRotate = getUnit(n, 360)
  const wrapperScale = 1 + getUnit(n, SIZE / 12) / 10
  const isMouthOpen = getBoolean(n, 2)
  const isCircle = getBoolean(n, 1)
  const eyeSpread = getUnit(n, 5)
  const mouthSpread = getUnit(n, 3)
  const faceRotate = getUnit(n, 10, 3)
  const faceTranslateX = wrapperTranslateX > SIZE / 6 ? wrapperTranslateX / 2 : getUnit(n, 8, 1)
  const faceTranslateY = wrapperTranslateY > SIZE / 6 ? wrapperTranslateY / 2 : getUnit(n, 7, 2)

  const mouth = isMouthOpen
    ? `<path d="M15 ${19 + mouthSpread}c2 1 4 1 6 0" stroke="${faceColor}" fill="none" stroke-linecap="round"/>`
    : `<path d="M13,${19 + mouthSpread} a1,0.75 0 0,0 10,0" fill="${faceColor}"/>`

  return `<svg viewBox="0 0 ${SIZE} ${SIZE}" fill="none" xmlns="http://www.w3.org/2000/svg">` +
    `<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${SIZE}" height="${SIZE}"><rect width="${SIZE}" height="${SIZE}" rx="${SIZE * 2}" fill="#FFFFFF"/></mask>` +
    '<g mask="url(#m)">' +
    `<rect width="${SIZE}" height="${SIZE}" fill="${backgroundColor}"/>` +
    `<rect x="0" y="0" width="${SIZE}" height="${SIZE}" transform="translate(${wrapperTranslateX} ${wrapperTranslateY}) rotate(${wrapperRotate} ${SIZE / 2} ${SIZE / 2}) scale(${wrapperScale})" fill="${wrapperColor}" rx="${isCircle ? SIZE : SIZE / 6}"/>` +
    `<g transform="translate(${faceTranslateX} ${faceTranslateY}) rotate(${faceRotate} ${SIZE / 2} ${SIZE / 2})">` +
    mouth +
    `<rect x="${14 - eyeSpread}" y="14" width="1.5" height="2" rx="1" stroke="none" fill="${faceColor}"/>` +
    `<rect x="${20 + eyeSpread}" y="14" width="1.5" height="2" rx="1" stroke="none" fill="${faceColor}"/>` +
    '</g></g></svg>'
}

export const getAvatarUrl = (name, colors = AVATAR_PALETTES.user) => {
  const svg = buildBeamSvg(String(name ?? ''), colors)
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
