import { Form, InputNumber } from 'antd'
import type { InputNumberProps } from 'antd'
import { Controller } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useFieldControl } from './field'
import type { FormFieldProps } from './field'

export type FormInputNumberProps<T extends FieldValues> = FormFieldProps<T> & Omit<InputNumberProps, 'name' | 'value' | 'onChange'>

export function FormInputNumber<T extends FieldValues>({ name, control, label, required, tooltip, id, ...props }: FormInputNumberProps<T>) {
  const fieldControl = useFieldControl(control)
  const fieldId = id ?? name

  return (
    <Controller
      name={name}
      control={fieldControl}
      render={({ field, fieldState }) => (
        <Form.Item label={label} required={required} tooltip={tooltip} htmlFor={fieldId} layout="vertical" validateStatus={fieldState.error ? 'error' : undefined} help={fieldState.error?.message}>
          <InputNumber {...props} id={fieldId} name={field.name} value={(field.value ?? null) as InputNumberProps['value']} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref} />
        </Form.Item>
      )}
    />
  )
}
