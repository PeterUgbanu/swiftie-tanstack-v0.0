import type { AnyFieldApi } from '@tanstack/react-form'


export function FieldInfo({ field }: { field: AnyFieldApi }) {
  return (
    <>
        {
            field.state.meta.isTouched && !field.state.meta.isValid ? 
                <em className='text-xs mt-1 text-muted-foreground'>
                  {field.state.meta.errors.map((error) => error.message).join(", ")}
                </em> : null
        }
        { field.state.meta.isValidating ? 'Validating...' : null }
    </>
  )
}
