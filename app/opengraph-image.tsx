import { ImageResponse } from 'next/og'

export const alt = 'Cristhian Campos, desarrollador full stack: hago software que los negocios usan todos los días.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: '#0A0A0F',
                    color: '#ECEDE9',
                    padding: 72,
                }}
            >
                <div style={{ display: 'flex', gap: 28 }}>
                    {Array.from({ length: 6 }, (_, i) => (
                        <div key={i} style={{ width: 90, height: 12, background: i % 2 ? '#A855F7' : '#6366F1' }} />
                    ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', fontSize: 84, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>
                    <span>Hago software que</span>
                    <span>los negocios usan</span>
                    <span>todos los días.</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30, color: '#A3A7AE' }}>
                    <span>Cristhian Campos, ingeniero de sistemas</span>
                    <span>Girardot, Colombia</span>
                </div>
            </div>
        ),
        size,
    )
}
