import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const apiEndpoints = [
  {
    endpoint: "/api/users/auth",
    method: "POST",
    description: "Authenticate a user and return a session token.",
    status: "Active",
  },
  {
    endpoint: "/api/users",
    method: "POST",
    description: "Create a new user account.",
    status: "Active",
  },
  {
    endpoint: "/api/projects",
    method: "GET",
    description: "Retrieve a list of all projects for the authenticated user.",
    status: "Active",
  },
  {
    endpoint: "/api/projects/{id}",
    method: "GET",
    description: "Get details for a specific project.",
    status: "Active",
  },
  {
    endpoint: "/api/projects/{id}",
    method: "PUT",
    description: "Update a specific project.",
    status: "Active",
  },
  {
    endpoint: "/api/documentation/generate",
    method: "POST",
    description: "Generate documentation from a codebase using AI.",
    status: "Active",
  },
  {
    endpoint: "/api/users/profile",
    method: "GET",
    description: "Get the profile of the current user.",
    status: "Deprecated",
  },
  {
    endpoint: "/api/admin/stats",
    method: "GET",
    description: "Retrieve application-wide statistics (Admin only).",
    status: "In Development",
  },
]

const getMethodVariant = (method: string) => {
  switch (method) {
    case 'GET':
      return 'default'
    case 'POST':
      return 'secondary'
    case 'PUT':
      return 'outline'
    default:
      return 'destructive'
  }
}

const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'default'
      case 'In Development':
        return 'secondary'
      case 'Deprecated':
        return 'destructive'
      default:
        return 'outline'
    }
  }

export default function ApiManagementPage() {
  return (
    <div>
        <div className="mb-8">
            <h1 className="text-3xl font-bold font-headline tracking-tight">API Endpoint Management</h1>
            <p className="text-muted-foreground">Overview of available API endpoints for seamless frontend-backend integration.</p>
        </div>
        <div className="border rounded-lg">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Endpoint</TableHead>
                    <TableHead className="w-[100px]">Method</TableHead>
                    <TableHead className="w-[150px]">Status</TableHead>
                    <TableHead>Description</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {apiEndpoints.map((api) => (
                    <TableRow key={api.endpoint}>
                    <TableCell className="font-mono">{api.endpoint}</TableCell>
                    <TableCell>
                        <Badge variant={getMethodVariant(api.method)}>{api.method}</Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant={getStatusVariant(api.status)} className={api.status === 'Active' ? 'bg-green-500/20 text-green-700 border-green-500/30' : ''}>{api.status}</Badge>
                    </TableCell>
                    <TableCell>{api.description}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
        </div>
    </div>
  )
}
