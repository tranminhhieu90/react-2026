import { Form, Select } from 'antd'
import type { SelectProps } from 'antd'
import { Controller } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useFieldControl } from './field'
import type { FormFieldProps } from './field'

export type FormSelectProps<T extends FieldValues> = FormFieldProps<T> & Omit<SelectProps, 'name' | 'value' | 'onChange'>

export function FormSelect<T extends FieldValues>({ name, control, label, required, tooltip, id, ...props }: FormSelectProps<T>) {
  const fieldControl = useFieldControl(control)
  const fieldId = id ?? name

  return (
    <Controller
      name={name}
      control={fieldControl}
      render={({ field, fieldState }) => (
        <Form.Item label={label} required={required} tooltip={tooltip} htmlFor={fieldId} layout="vertical" validateStatus={fieldState.error ? 'error' : undefined} help={fieldState.error?.message}>
          <Select {...props} id={fieldId} value={field.value} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref} />
        </Form.Item>
      )}
    />
  )
}
