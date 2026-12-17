import { DatePicker, Form } from 'antd'
import type { DatePickerProps } from 'antd'
import { Controller } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useFieldControl } from './field'
import type { FormFieldProps } from './field'

export type FormDatePickerProps<T extends FieldValues> = FormFieldProps<T> & Omit<DatePickerProps, 'name' | 'value' | 'onChange'>

export function FormDatePicker<T extends FieldValues>({ name, control, label, required, tooltip, id, ...props }: FormDatePickerProps<T>) {
  const fieldControl = useFieldControl(control)
  const fieldId = id ?? name

  return (
    <Controller
      name={name}
      control={fieldControl}
      render={({ field, fieldState }) => (
        <Form.Item label={label} required={required} tooltip={tooltip} htmlFor={fieldId} layout="vertical" validateStatus={fieldState.error ? 'error' : undefined} help={fieldState.error?.message}>
          <DatePicker {...props} id={fieldId} value={(field.value ?? null) as DatePickerProps['value']} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref} />
        </Form.Item>
      )}
    />
  )
}
