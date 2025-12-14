'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { generateDocsAction } from './actions'
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Documentation
        </>
      )}
    </Button>
  )
}


export default function DocumentationPage() {
    const initialState = { message: '', errors: {}, documentation: '' };
    const [state, dispatch] = useFormState(generateDocsAction, initialState);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline tracking-tight">AI Documentation Tool</h1>
        <p className="text-muted-foreground">
          Paste in a code snippet, and our AI will automatically generate comprehensive documentation.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Code Input</CardTitle>
                <CardDescription>Enter the code you want to document.</CardDescription>
            </CardHeader>
            <CardContent>
                <form action={dispatch}>
                    <div className="grid w-full gap-4">
                        <div className="grid w-full gap-1.5">
                            <Label htmlFor="codebase">Codebase</Label>
                            <Textarea
                                id="codebase"
                                name="codebase"
                                placeholder="Paste your code here..."
                                className="min-h-[300px] font-mono text-xs"
                            />
                            {state.errors?.codebase && (
                                <p className="text-sm font-medium text-destructive">{state.errors.codebase}</p>
                            )}
                        </div>
                        <SubmitButton />
                    </div>
                </form>
            </CardContent>
        </Card>

        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline">Generated Documentation</CardTitle>
                <CardDescription>The AI-generated documentation will appear below.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                {state.documentation ? (
                    <div className="prose prose-sm dark:prose-invert max-w-none bg-secondary/50 p-4 rounded-md h-full overflow-y-auto">
                        <pre className="whitespace-pre-wrap font-sans text-sm">{state.documentation}</pre>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full border-2 border-dashed rounded-lg p-8">
                        <BrainCircuit className="h-12 w-12 mb-4" />
                        <p className="font-semibold">Waiting for input</p>
                        <p className="text-sm">Your generated documentation will be displayed here.</p>
                    </div>
                )}
            </CardContent>
        </Card>

      </div>
    </div>
  )
}
