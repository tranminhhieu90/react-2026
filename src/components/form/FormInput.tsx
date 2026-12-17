import { Form, Input } from 'antd'
import type { InputProps } from 'antd'
import { Controller } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useFieldControl } from './field'
import type { FormFieldProps } from './field'

export type FormInputProps<T extends FieldValues> = FormFieldProps<T> & Omit<InputProps, 'name' | 'value' | 'onChange'>

export function FormInput<T extends FieldValues>({ name, control, label, required, tooltip, id, ...props }: FormInputProps<T>) {
  const fieldControl = useFieldControl(control)
  const fieldId = id ?? name

  return (
    <Controller
      name={name}
      control={fieldControl}
      render={({ field, fieldState }) => (
        <Form.Item label={label} required={required} tooltip={tooltip} htmlFor={fieldId} layout="vertical" validateStatus={fieldState.error ? 'error' : undefined} help={fieldState.error?.message}>
          <Input {...props} id={fieldId} name={field.name} value={(field.value ?? '') as InputProps['value']} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref} />
        </Form.Item>
      )}
    />
  )
}
