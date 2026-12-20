/**
 * Procedural sprite drawing utilities for FUD RUN.
 * Draws game entities directly to canvas without external image assets.
 */

export function drawCoin(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color = '#ffd042') {
  ctx.save()
  ctx.translate(x, y)
  ctx.beginPath()
  ctx.arc(0, 0, size / 2, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.stroke()
  // inner detail
  ctx.beginPath()
  ctx.arc(0, 0, size / 4, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.restore()
}

export function drawETHIcon(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.beginPath()
  ctx.moveTo(-size / 2, -size / 2)
  ctx.lineTo(0, size / 2)
  ctx.lineTo(size / 2, -size / 2)
  ctx.lineTo(0, size / 4)
  ctx.closePath()
  ctx.fillStyle = '#fff'
  ctx.fill()
  ctx.strokeStyle = '#201755'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.restore()
}

export function drawShield(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color = '#68ffe6') {
  ctx.save()
  ctx.translate(x, y)
  ctx.beginPath()
  ctx.moveTo(-size / 2, -size / 4)
  ctx.lineTo(0, -size / 2)
  ctx.lineTo(size / 2, -size / 4)
  ctx.lineTo(size / 2, size / 2)
  ctx.lineTo(0, size / 4)
  ctx.lineTo(-size / 2, size / 2)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.restore()
}

export function drawTrophy(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.strokeStyle = '#ffd042'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(-size / 3, -size / 2)
  ctx.lineTo(-size / 3, -size / 4)
  ctx.lineTo(-size / 2, 0)
  ctx.lineTo(-size / 2, size / 2)
  ctx.lineTo(0, size)
  ctx.lineTo(size / 2, size / 2)
  ctx.lineTo(size / 2, 0)
  ctx.lineTo(size / 3, -size / 4)
  ctx.lineTo(size / 3, -size / 2)
  ctx.closePath()
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(-size / 3, -size / 6)
  ctx.lineTo(size / 3, -size / 6)
  ctx.stroke()
  ctx.restore()
}

export function drawBook(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(-size / 2, -size / 2)
  ctx.lineTo(-size / 2, size / 2)
  ctx.lineTo(size / 2, size / 2)
  ctx.lineTo(size / 2, -size / 2)
  ctx.closePath()
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(0, -size / 2)
  ctx.lineTo(0, size / 2)
  ctx.stroke()
  ctx.restore()
}

export function drawPlay(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.moveTo(-size / 2, -size / 2)
  ctx.lineTo(size / 2, 0)
  ctx.lineTo(-size / 2, size / 2)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export function drawPause(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(-size / 4, -size / 2)
  ctx.lineTo(-size / 4, size / 2)
  ctx.moveTo(size / 4, -size / 2)
  ctx.lineTo(size / 4, size / 2)
  ctx.stroke()
  ctx.restore()
}

export function drawX(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(-size / 2, -size / 2)
  ctx.lineTo(size / 2, size / 2)
  ctx.moveTo(size / 2, -size / 2)
  ctx.lineTo(-size / 2, size / 2)
  ctx.stroke()
  ctx.restore()
}

export function drawArrow(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, dir: 'left' | 'right' | 'up') {
  ctx.save()
  ctx.translate(x, y)
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2.3
  ctx.beginPath()
  if (dir === 'left') {
    ctx.moveTo(size / 2, -size / 2)
    ctx.lineTo(0, 0)
    ctx.lineTo(size / 2, size / 2)
  } else if (dir === 'right') {
    ctx.moveTo(-size / 2, -size / 2)
    ctx.lineTo(0, 0)
    ctx.lineTo(-size / 2, size / 2)
  } else {
    ctx.moveTo(-size / 2, size / 2)
    ctx.lineTo(0, 0)
    ctx.lineTo(size / 2, size / 2)
  }
  ctx.stroke()
  ctx.restore()
}

export function drawFUDPost(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = '#ff4761'
  ctx.fillRect(-w / 2, -h, w, h)
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.strokeRect(-w / 2, -h, w, h)
  // exclamation mark
  ctx.fillStyle = '#fff'
  ctx.fillRect(-2, -h * 0.6, 4, h * 0.3)
  ctx.fillRect(-2, -h * 0.2, 4, 4)
  ctx.restore()
}

export function drawBarrier(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = '#ff8330'
  ctx.beginPath()
  ctx.moveTo(-w / 2, -h)
  ctx.lineTo(w / 2, -h)
  ctx.lineTo(w / 4, 0)
  ctx.lineTo(-w / 4, 0)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.restore()
}

export function drawBeam(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, time: number) {
  ctx.save()
  ctx.translate(x, y)
  const pulse = (Math.sin(time * 0.005) + 1) / 2
  ctx.fillStyle = `rgba(255, 100, 100, ${0.4 + pulse * 0.4})`
  ctx.fillRect(-w / 2, -h / 2, w, h)
  ctx.strokeStyle = `rgba(255, 255, 255, ${0.6 + pulse * 0.4})`
  ctx.lineWidth = 2
  ctx.strokeRect(-w / 2, -h / 2, w, h)
  ctx.restore()
}

export function drawWhaleWave(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, time: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.strokeStyle = '#68ffe6'
  ctx.lineWidth = 4
  ctx.beginPath()
  for (let i = 0; i <= w; i += 10) {
    const offset = Math.sin((i + time * 0.002) * 0.02) * 15
    ctx.lineTo(i - w / 2, offset - 10)
  }
  ctx.stroke()
  ctx.restore()
}

export function drawHearts(ctx: CanvasRenderingContext2D, x: number, y: number, count: number, lost: number) {
  for (let i = 0; i < count; i++) {
    const hx = x + i * 22
    const isLost = i >= count - lost
    ctx.save()
    ctx.translate(hx, y)
    ctx.transform(1, 0, Math.tan(-0.25), 1, 0, 0) // skewX
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(12, -4)
    ctx.lineTo(24, 0)
    ctx.lineTo(12, 14)
    ctx.closePath()
    ctx.fillStyle = isLost ? '#3b3053' : `linear-gradient(180deg, #ffdf47, #ff8c1d)`
    if (!isLost) {
      const grad = ctx.createLinearGradient(0, 0, 0, 14)
      grad.addColorStop(0, '#ffdf47')
      grad.addColorStop(1, '#ff8c1d')
      ctx.fillStyle = grad
    }
    ctx.fill()
    ctx.strokeStyle = isLost ? '#71638a' : 'rgba(255,255,255,0.4)'
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.restore()
  }
}
