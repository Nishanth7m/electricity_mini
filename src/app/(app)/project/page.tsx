import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const ChecklistItem = ({ children }: { children: React.ReactNode }) => (
    <div className="flex items-center gap-3">
        <CheckCircle2 className="h-5 w-5 text-green-500" />
        <span className="text-muted-foreground">{children}</span>
    </div>
)

export default function ProjectPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Project Lifecycle</h1>
        <p className="text-muted-foreground">Follow the structured path to build your full-stack application.</p>
      </div>

      <Tabs defaultValue="planning" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-6">
          <TabsTrigger value="planning">Planning</TabsTrigger>
          <TabsTrigger value="setup">Setup</TabsTrigger>
          <TabsTrigger value="frontend">Frontend</TabsTrigger>
          <TabsTrigger value="backend">Backend</TabsTrigger>
          <TabsTrigger value="database">Database</TabsTrigger>
          <TabsTrigger value="deployment">Deployment</TabsTrigger>
        </TabsList>

        <Card>
            <TabsContent value="planning">
                <CardHeader>
                    <CardTitle className="font-headline">Part 1: Planning and Design</CardTitle>
                    <CardDescription>Define the project scope, requirements, architecture, and design wireframes and data models.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>A solid plan is the foundation of a successful project. In this phase, you'll outline what you're building, why you're building it, and how you'll build it.</p>
                    <div className="space-y-3 p-4 bg-secondary/50 rounded-lg">
                        <h3 className="font-semibold">Key Deliverables:</h3>
                        <ChecklistItem>Project Scope Document</ChecklistItem>
                        <ChecklistItem>User Personas and Stories</ChecklistItem>
                        <ChecklistItem>Architectural Diagram</ChecklistItem>
                        <ChecklistItem>UI/UX Wireframes</ChecklistItem>
                        <ChecklistItem>Database Schema Design</ChecklistItem>
                    </div>
                </CardContent>
            </TabsContent>
            <TabsContent value="setup">
                <CardHeader>
                    <CardTitle className="font-headline">Part 2: Development Environment Setup</CardTitle>
                    <CardDescription>Set up the frontend and backend development environments and connect the database.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>Prepare your tools and workspace. A properly configured environment minimizes friction and maximizes productivity during development.</p>
                    <div className="space-y-3 p-4 bg-secondary/50 rounded-lg">
                        <h3 className="font-semibold">Key Tasks:</h3>
                        <ChecklistItem>Install Node.js, Python, and other required runtimes</ChecklistItem>
                        <ChecklistItem>Initialize Next.js frontend project</ChecklistItem>
                        <ChecklistItem>Set up backend framework (e.g., Flask, Django)</ChecklistItem>
                        <ChecklistItem>Install and configure SQL database (e.g., PostgreSQL)</ChecklistItem>
                        <ChecklistItem>Establish database connection from the backend</ChecklistItem>
                    </div>
                </CardContent>
            </TabsContent>
            <TabsContent value="frontend">
                <CardHeader>
                    <CardTitle className="font-headline">Part 3: Frontend Development</CardTitle>
                    <CardDescription>Build the user interface using HTML, CSS, and JavaScript, ensuring responsiveness and interactivity.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>Bring your designs to life by building the client-side of your application. Focus on user experience, accessibility, and performance.</p>
                    <div className="space-y-3 p-4 bg-secondary/50 rounded-lg">
                        <h3 className="font-semibold">Core Activities:</h3>
                        <ChecklistItem>Component-based UI development with React (via Next.js)</ChecklistItem>
                        <ChecklistItem>Styling with Tailwind CSS and shadcn/ui</ChecklistItem>
                        <ChecklistItem>State management (e.g., React Context, Zustand)</ChecklistItem>
                        <ChecklistItem>Client-side routing with Next.js App Router</ChecklistItem>
                        <ChecklistItem>Fetching data from backend APIs/Server Actions</ChecklistItem>
                    </div>
                </CardContent>
            </TabsContent>
            <TabsContent value="backend">
                <CardHeader>
                    <CardTitle className="font-headline">Part 4: Backend Development</CardTitle>
                    <CardDescription>Implement server-side logic, develop API endpoints, and integrate them with the frontend.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>The backend is the engine of your application. Here you'll handle business logic, data processing, and communication with the database and frontend.</p>
                    <div className="space-y-3 p-4 bg-secondary/50 rounded-lg">
                        <h3 className="font-semibold">Core Activities:</h3>
                        <ChecklistItem>Create RESTful API endpoints or Server Actions</ChecklistItem>
                        <ChecklistItem>Implement User Authentication and Authorization</ChecklistItem>
                        <ChecklistItem>Write business logic for core features</ChecklistItem>
                        <ChecklistItem>Handle data validation and sanitization</ChecklistItem>
                        <ChecklistItem>Integrate with third-party services if needed</ChecklistItem>
                    </div>
                </CardContent>
            </TabsContent>
            <TabsContent value="database">
                <CardHeader>
                    <CardTitle className="font-headline">Part 5: Database Integration</CardTitle>
                    <CardDescription>Create and manage the database using SQL, and implement CRUD operations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>Data is a critical asset. This phase focuses on creating a robust database structure and implementing the logic to interact with it safely and efficiently.</p>
                    <div className="space-y-3 p-4 bg-secondary/50 rounded-lg">
                        <h3 className="font-semibold">Key Tasks:</h3>
                        <ChecklistItem>Write SQL scripts for table creation (migrations)</ChecklistItem>
                        <ChecklistItem>Implement Create, Read, Update, Delete (CRUD) functions</ChecklistItem>
                        <ChecklistItem>Use an ORM (e.g., SQLAlchemy, Prisma) to map objects to tables</ChecklistItem>
                        <ChecklistItem>Ensure data integrity with constraints and transactions</ChecklistItem>
                        <ChecklistItem>Optimize queries for performance</ChecklistItem>
                    </div>
                </CardContent>
            </TabsContent>
            <TabsContent value="deployment">
                <CardHeader>
                    <CardTitle className="font-headline">Part 6: Deployment</CardTitle>
                    <CardDescription>Deploy the application to a hosting platform and ensure it is accessible and functional.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>The final step is to share your creation with the world. This involves configuring a production environment and automating the deployment process.</p>
                    <div className="space-y-3 p-4 bg-secondary/50 rounded-lg">
                        <h3 className="font-semibold">Deployment Pipeline:</h3>
                        <ChecklistItem>Choose a hosting provider (e.g., Firebase App Hosting, Vercel, AWS)</ChecklistItem>
                        <ChecklistItem>Configure environment variables for production</ChecklistItem>
                        <ChecklistItem>Set up a CI/CD pipeline (e.g., GitHub Actions)</ChecklistItem>
                        <ChecklistItem>Run production build and database migrations</ChecklistItem>
                        <ChecklistItem>Configure a custom domain and SSL</ChecklistItem>
                    </div>
                </CardContent>
            </TabsContent>
        </Card>
      </Tabs>
    </div>
  )
}
