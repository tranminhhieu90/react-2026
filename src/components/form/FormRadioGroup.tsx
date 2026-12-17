import { Form, Radio } from 'antd'
import type { RadioGroupProps } from 'antd'
import { Controller } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useFieldControl } from './field'
import type { FormFieldProps } from './field'

export type FormRadioGroupProps<T extends FieldValues> = FormFieldProps<T> & Omit<RadioGroupProps, 'name' | 'value' | 'onChange'>

export function FormRadioGroup<T extends FieldValues>({ name, control, label, required, tooltip, id, ...props }: FormRadioGroupProps<T>) {
  const fieldControl = useFieldControl(control)
  const fieldId = id ?? name

  return (
    <Controller
      name={name}
      control={fieldControl}
      render={({ field, fieldState }) => (
        <Form.Item label={label} required={required} tooltip={tooltip} htmlFor={fieldId} layout="vertical" validateStatus={fieldState.error ? 'error' : undefined} help={fieldState.error?.message}>
          <Radio.Group {...props} id={fieldId} name={field.name} value={field.value} onChange={(event) => field.onChange(event.target.value)} onBlur={field.onBlur} ref={field.ref} />
        </Form.Item>
      )}
    />
  )
}
