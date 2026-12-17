import { Form, Switch } from 'antd'
import type { SwitchProps } from 'antd'
import { Controller } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useFieldControl } from './field'
import type { FormFieldProps } from './field'

export type FormSwitchProps<T extends FieldValues> = FormFieldProps<T> & Omit<SwitchProps, 'name' | 'value' | 'onChange'>

export function FormSwitch<T extends FieldValues>({ name, control, label, required, tooltip, id, ...props }: FormSwitchProps<T>) {
  const fieldControl = useFieldControl(control)
  const fieldId = id ?? name

  return (
    <Controller
      name={name}
      control={fieldControl}
      render={({ field, fieldState }) => (
        <Form.Item label={label} required={required} tooltip={tooltip} htmlFor={fieldId} layout="vertical" validateStatus={fieldState.error ? 'error' : undefined} help={fieldState.error?.message}>
          <span onBlur={field.onBlur}>
            <Switch {...props} id={fieldId} checked={Boolean(field.value)} onChange={field.onChange} ref={field.ref} />
          </span>
        </Form.Item>
      )}
    />
  )
}
