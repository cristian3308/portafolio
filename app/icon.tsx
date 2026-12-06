import { ImageResponse } from 'next/og'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

export default function Icon() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #6366F1, #A855F7)',
                    borderRadius: 14,
                    color: '#FFFFFF',
                    fontSize: 46,
                    fontWeight: 800,
                }}
            >
                C
            </div>
        ),
        size,
    )
}
