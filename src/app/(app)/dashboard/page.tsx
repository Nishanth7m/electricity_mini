import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { ArrowRight, FileText, Settings, Database, Rocket, Code, Layout } from 'lucide-react'

const projectParts = [
  {
    title: 'Planning and Design',
    description: 'Define project scope, requirements, architecture, and design data models.',
    link: '/project',
    imageId: 'dashboard-planning',
    icon: FileText
  },
  {
    title: 'Dev Environment Setup',
    description: 'Set up frontend and backend environments, and configure the database.',
    link: '/project',
    imageId: 'dashboard-dev',
    icon: Settings
  },
  {
    title: 'Frontend Development',
    description: 'Build a responsive and interactive user interface with modern technologies.',
    link: '/project',
    imageId: 'dashboard-frontend',
    icon: Layout
  },
  {
    title: 'Backend Development',
    description: 'Implement server-side logic, API endpoints, and business rules.',
    link: '/project',
    imageId: 'dashboard-backend',
    icon: Code
  },
  {
    title: 'Database Integration',
    description: 'Manage data with SQL, implementing CRUD operations for data persistence.',
    link: '/project',
    imageId: 'dashboard-database',
    icon: Database
  },
  {
    title: 'Deployment',
    description: 'Deploy the application to a hosting platform for public access.',
    link: '/project',
    imageId: 'dashboard-deploy',
    icon: Rocket
  },
]

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome Back, Max!</h1>
        <p className="text-muted-foreground">Here is an overview of your full-stack project journey.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectParts.map((part) => {
          const image = PlaceHolderImages.find((img) => img.id === part.imageId)
          return (
            <Card key={part.title} className="flex flex-col overflow-hidden group">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                 <div className="p-3 rounded-full bg-accent/10 border border-accent/20 text-accent">
                    <part.icon className="h-6 w-6"/>
                </div>
                <CardTitle className="font-headline text-xl">{part.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm">{part.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <Link href={part.link}>
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
