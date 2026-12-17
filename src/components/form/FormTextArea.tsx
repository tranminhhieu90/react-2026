import { Form, Input } from 'antd'
import type { ComponentProps } from 'react'
import { Controller } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useFieldControl } from './field'
import type { FormFieldProps } from './field'

export type FormTextAreaProps<T extends FieldValues> = FormFieldProps<T> & Omit<ComponentProps<typeof Input.TextArea>, 'name' | 'value' | 'onChange'>

export function FormTextArea<T extends FieldValues>({ name, control, label, required, tooltip, id, ...props }: FormTextAreaProps<T>) {
  const fieldControl = useFieldControl(control)
  const fieldId = id ?? name

  return (
    <Controller
      name={name}
      control={fieldControl}
      render={({ field, fieldState }) => (
        <Form.Item label={label} required={required} tooltip={tooltip} htmlFor={fieldId} layout="vertical" validateStatus={fieldState.error ? 'error' : undefined} help={fieldState.error?.message}>
          <Input.TextArea {...props} id={fieldId} name={field.name} value={(field.value ?? '') as ComponentProps<typeof Input.TextArea>['value']} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref} />
        </Form.Item>
      )}
    />
  )
}
