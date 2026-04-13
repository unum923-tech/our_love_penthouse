"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Heart } from "lucide-react"

export default function PenthousePage() {
  const [stars, setStars] = useState<Array<{ id: number; left: number; top: number; delay: number; size: number }>>([])

  useEffect(() => {
    const generatedStars = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 40,
      delay: Math.random() * 3,
      size: Math.random() * 2 + 1,
    }))
    setStars(generatedStars)
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated stars background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute animate-pulse rounded-full bg-foreground/40"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: "2s",
            }}
          />
        ))}
      </div>

      {/* Red ambient glow effects */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[150px]" />
        <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-primary/15 blur-[150px]" />
        <div className="absolute left-1/2 top-3/4 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Hero section with full viewport image */}
        <section className="relative flex h-screen items-center justify-center">
          {/* Main penthouse image */}
          <div className="absolute inset-0">
            <Image
              src="/penthouse-view.jpg"
              alt="Our penthouse view at night"
              fill
              className="object-cover opacity-80"
              priority
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-transparent" />
          </div>

          {/* Centered text content */}
          <div className="relative z-10 flex flex-col items-center px-4 text-center">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-px w-12 bg-primary/60 md:w-24" />
              <Heart className="h-5 w-5 text-primary" fill="currentColor" />
              <div className="h-px w-12 bg-primary/60 md:w-24" />
            </div>
            
            <h1 className="font-serif text-4xl font-light tracking-wide text-foreground md:text-6xl lg:text-7xl text-balance">
              Our Place in the Sky
            </h1>
            
            <p className="mt-6 max-w-md text-sm font-light tracking-widest text-muted-foreground md:text-base">
              Where the city lights meet the stars
            </p>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs tracking-widest text-muted-foreground"></span>
              <div className="h-12 w-px animate-pulse bg-gradient-to-b from-primary/60 to-transparent" />
            </div>
          </div>
        </section>

        {/* Quote section */}
        <section className="relative flex min-h-[50vh] items-center justify-center px-6 py-24">
          <div className="max-w-2xl text-center">
            <blockquote className="font-serif text-2xl font-light italic leading-relaxed text-foreground/90 md:text-3xl text-balance">
              {'"'} Just remember ...
              My life is bitter like coffee, the coffee we used to drink ...
               my life without you{'"'}
            </blockquote>
            <div className="mt-8 flex items-center justify-center gap-2">
              <Heart className="h-4 w-4 text-primary" fill="currentColor" />
              <span className="text-sm tracking-widest text-muted-foreground">us</span>
              <Heart className="h-4 w-4 text-primary" fill="currentColor" />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto py-8">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-border" />
              <Heart className="h-3 w-3 text-primary/60" fill="currentColor" />
              <div className="h-px w-8 bg-border" />
            </div>
            <p className="text-xs tracking-widest text-muted-foreground/60">
              our little corner of the world <br />
              <center>yakine & abderrahmane </center>
              <center> eternal love </center> 
            </p>
          </div>
        </footer>
      </div>
    </main>
  )
}
