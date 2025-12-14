'use server'

import { generateDocumentation } from "@/ai/flows/generate-documentation"
import { z } from "zod"

const GenerateDocSchema = z.object({
  codebase: z.string().min(10, { message: "Codebase must be at least 10 characters." }),
})

export type FormState = {
  message: string;
  documentation?: string;
  errors?: {
    codebase?: string[];
  }
}

export async function generateDocsAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = GenerateDocSchema.safeParse({
    codebase: formData.get('codebase'),
  })

  if (!validatedFields.success) {
    return {
      message: 'Validation failed.',
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  try {
    const result = await generateDocumentation({ codebase: validatedFields.data.codebase });
    if (result.documentation) {
      return {
        message: 'Documentation generated successfully.',
        documentation: result.documentation
      }
    } else {
        return { message: 'Failed to generate documentation. The AI model did not return any content.' }
    }
  } catch (error) {
    console.error(error)
    return { message: 'An unexpected error occurred on the server.' }
  }
}
