import { Checkbox, Form } from 'antd'
import type { CheckboxProps } from 'antd'
import { Controller } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useFieldControl } from './field'
import type { FormFieldProps } from './field'

export type FormCheckboxProps<T extends FieldValues> = FormFieldProps<T> & Omit<CheckboxProps, 'name' | 'value' | 'onChange'>

export function FormCheckbox<T extends FieldValues>({ name, control, label, required, tooltip, id, ...props }: FormCheckboxProps<T>) {
  const fieldControl = useFieldControl(control)
  const fieldId = id ?? name

  return (
    <Controller
      name={name}
      control={fieldControl}
      render={({ field, fieldState }) => (
        <Form.Item label={label} required={required} tooltip={tooltip} htmlFor={fieldId} layout="vertical" validateStatus={fieldState.error ? 'error' : undefined} help={fieldState.error?.message}>
          <Checkbox {...props} id={fieldId} name={field.name} checked={Boolean(field.value)} onChange={(event) => field.onChange(event.target.checked)} onBlur={field.onBlur} ref={field.ref} />
        </Form.Item>
      )}
    />
  )
}
