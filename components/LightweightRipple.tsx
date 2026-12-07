"use client"

import React, { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'

const WaterWave = dynamic(
  () => import('react-water-wave'),
  { ssr: false }
)

export default function LightweightRipple({
  imageUrl,
  priority = false,
}: {
  imageUrl: string
  priority?: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-auto"
    >
      <Image
        src={imageUrl}
        alt=""
        fill
        priority={priority}
        fetchPriority={priority ? 'high' : 'auto'}
        sizes="100vw"
        className="object-cover object-center pointer-events-none select-none"
      />
      <WaterWave
        imageUrl={imageUrl}
        crossOrigin="anonymous"
        style={{ width: '100%', height: '100%', backgroundSize: 'cover', backgroundPosition: 'center' }}
        dropRadius={20}
        perturbance={0.03}
        resolution={512}
        interactive={true}
      >
        {({ drop }: any) => <AmbientDropper drop={drop} containerRef={containerRef} />}
      </WaterWave>
    </div>
  )
}

function AmbientDropper({ drop, containerRef }: { drop: any; containerRef: React.RefObject<HTMLDivElement | null> }) {
  useEffect(() => {
    if (!drop) return
    const interval = setInterval(() => {
      const container = containerRef.current
      if (!container) return
      const width = container.offsetWidth || (typeof window !== 'undefined' ? window.innerWidth : 1440)
      const height = container.offsetHeight || (typeof window !== 'undefined' ? window.innerHeight : 900)
      const x = Math.random() * width
      const y = Math.random() * height
      drop({
        x,
        y,
        radius: 14 + Math.random() * 8,
        strength: 0.015 + Math.random() * 0.02,
      })
    }, 3500)

    return () => clearInterval(interval)
  }, [drop, containerRef])

  return <div className="w-full h-full" />
}
