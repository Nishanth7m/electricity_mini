import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Logo } from '@/components/icons'

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image')

  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Logo className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-primary">FullStackFlow</h1>
        </div>
        <nav>
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button variant="default" asChild className="ml-2 bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/signup">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-grow">
        <section className="container mx-auto px-4 py-16 md:py-24 text-center">
          <h2 className="text-4xl md:text-6xl font-bold font-headline text-primary mb-4 animate-fade-in-up">
            Build and Deploy with Confidence
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            FullStackFlow guides you through the entire web application lifecycle, from planning and design to a fully deployed, production-ready app.
          </p>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/signup">Start Your Project Today</Link>
            </Button>
          </div>
        </section>
        <section className="container mx-auto px-4 pb-16 md:pb-24">
          {heroImage && (
             <div className="relative aspect-[16/9] w-full max-w-6xl mx-auto rounded-xl shadow-2xl overflow-hidden">
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
             </div>
          )}
        </section>
      </main>
      <footer className="text-center p-4 text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} FullStackFlow. All rights reserved.</p>
      </footer>
    </div>
  )
}
