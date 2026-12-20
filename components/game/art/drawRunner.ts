/**
 * Draws the player avatar (Klintoshi) procedurally on canvas.
 */

export function drawRunner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lane: number,
  frame: number,
  jumping: boolean,
  mood: 'neutral' | 'hit' | 'power' = 'neutral'
) {
  const LANE = 80
  const cx = lane * LANE // continuous while lane-changing (±80px per lane)
  const bounce = jumping ? 0 : Math.sin(frame * 0.15) * 6

  ctx.save()
  ctx.translate(cx + x, y - bounce)

  // Body
  ctx.fillStyle = '#fffcf5'
  ctx.beginPath()
  ctx.ellipse(0, 0, 14, 20, 0, 0, Math.PI * 2)
  ctx.fill()

  // Head
  ctx.fillStyle = '#ffe0b2'
  ctx.beginPath()
  ctx.arc(0, -22, 13, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#0b0924'
  ctx.lineWidth = 2
  ctx.stroke()

  // Eyes
  ctx.fillStyle = '#0b0924'
  ctx.beginPath()
  ctx.arc(-5, -24, 2.5, 0, Math.PI * 2)
  ctx.arc(5, -24, 2.5, 0, Math.PI * 2)
  ctx.fill()

  // Mood expression
  if (mood === 'hit') {
    ctx.strokeStyle = '#ff4761'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(-4, -20)
    ctx.lineTo(4, -20)
    ctx.stroke()
  } else if (mood === 'power') {
    ctx.fillStyle = '#68ffe6'
    ctx.beginPath()
    ctx.arc(0, -26, 6, 0, Math.PI * 2)
    ctx.fill()
  }

  // Arms
  ctx.strokeStyle = '#ffe0b2'
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  const armSwing = Math.sin(frame * 0.2) * 10
  ctx.beginPath()
  ctx.moveTo(-12, 0)
  ctx.lineTo(-18, armSwing - 5)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(12, 0)
  ctx.lineTo(18, -armSwing - 5)
  ctx.stroke()

  // Legs
  const legSwing = Math.sin(frame * 0.2 + Math.PI) * 8
  ctx.beginPath()
  ctx.moveTo(-6, 20)
  ctx.lineTo(-4, 28 + legSwing)
  ctx.moveTo(6, 20)
  ctx.lineTo(4, 28 - legSwing)
  ctx.stroke()

  // Cape
  ctx.fillStyle = 'rgba(255, 208, 66, 0.3)'
  ctx.beginPath()
  ctx.moveTo(14, 10)
  ctx.lineTo(26, 10)
  ctx.lineTo(22, 30)
  ctx.lineTo(16, 30)
  ctx.closePath()
  ctx.fill()

  ctx.restore()
}
