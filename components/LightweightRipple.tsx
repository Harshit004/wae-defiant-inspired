"use client"

import React, { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Image, { getImageProps } from 'next/image'

const WaterWave = dynamic(
  () => import('react-water-wave'),
  { ssr: false }
)

interface LightweightRippleProps {
  imageUrl?: string
  mobileImageUrl?: string
  desktopImageUrl?: string
  mobileUnoptimized?: boolean
  desktopUnoptimized?: boolean
  priority?: boolean
}

export default function LightweightRipple({
  imageUrl,
  mobileImageUrl,
  desktopImageUrl,
  mobileUnoptimized = false,
  desktopUnoptimized = false,
  priority = false,
}: LightweightRippleProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [enableWave, setEnableWave] = useState(false)
  const [activeDesktopWave, setActiveDesktopWave] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isDesktop = window.innerWidth >= 768
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isDesktop || prefersReducedMotion) return

    setActiveDesktopWave(true)
    const win = window as any
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setEnableWave(true), { timeout: 1500 })
      return () => win.cancelIdleCallback?.(id)
    }
    const timer = setTimeout(() => setEnableWave(true), 800)
    return () => clearTimeout(timer)
  }, [])

  const waveImageUrl = (activeDesktopWave && desktopImageUrl) || imageUrl || desktopImageUrl || mobileImageUrl || ''

  if (mobileImageUrl && desktopImageUrl) {
    const common = { alt: '', fill: true, sizes: '100vw' as const }
    const {
      props: { src: desktopSrc, srcSet: desktopSrcSet },
    } = getImageProps({
      ...common,
      src: desktopImageUrl,
      quality: 95,
      unoptimized: desktopUnoptimized,
    })
    const {
      props: { srcSet: mobileSrcSet, ...mobileRest },
    } = getImageProps({
      ...common,
      src: mobileImageUrl,
      quality: 90,
      priority,
      unoptimized: mobileUnoptimized,
    })

    return (
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full pointer-events-auto"
      >
        <picture className="block w-full h-full pointer-events-none select-none">
          <source media="(min-width: 768px)" srcSet={desktopSrcSet || desktopSrc} />
          <source media="(max-width: 767px)" srcSet={mobileSrcSet || mobileRest.src} />
          <img
            {...mobileRest}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            className="w-full h-full object-cover object-center pointer-events-none select-none"
          />
        </picture>
        {enableWave && waveImageUrl && (
          <div className="absolute inset-0 w-full h-full">
            <WaterWave
              imageUrl={waveImageUrl}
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
        )}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-auto"
    >
      <Image
        src={imageUrl || ''}
        alt=""
        fill
        quality={90}
        priority={priority}
        fetchPriority={priority ? 'high' : 'auto'}
        sizes="100vw"
        className="object-cover object-center pointer-events-none select-none"
      />
      {enableWave && waveImageUrl && (
        <div className="absolute inset-0 w-full h-full">
          <WaterWave
            imageUrl={waveImageUrl}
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
      )}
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
