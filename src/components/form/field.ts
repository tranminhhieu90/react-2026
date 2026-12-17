import type { FormItemProps } from 'antd'
import { useFormContext } from 'react-hook-form'
import type { Control, FieldValues, Path } from 'react-hook-form'

export type FormFieldProps<T extends FieldValues> = {
  name: Path<T>
  control?: Control<T>
  label?: FormItemProps['label']
  required?: boolean
  tooltip?: FormItemProps['tooltip']
}

export function useFieldControl<T extends FieldValues>(control?: Control<T>) {
  const context = useFormContext<T>()
  return control ?? context?.control
}
