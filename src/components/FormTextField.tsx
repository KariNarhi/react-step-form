import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import { isRequired } from "../schema";
import type { FormField, FormValues } from "../schema";

interface Props {
  name: FormField;
  label: string;
  placeholder: string;
  multiline?: boolean;
  type?: string;
  autoComplete?: string;
}

export function FormTextField({
  name,
  label,
  placeholder,
  multiline,
  type,
  autoComplete
}: Props) {
  const { control } = useFormContext<FormValues>();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { ref, ...field }, fieldState }) => (
        <TextField
          {...field}
          inputRef={ref}
          variant="outlined"
          fullWidth
          label={label}
          placeholder={placeholder}
          multiline={multiline}
          type={type}
          autoComplete={autoComplete}
          minRows={multiline ? 3 : undefined}
          required={isRequired(name)}
          error={!!fieldState.error}
          helperText={fieldState.error?.message ?? " "}
        />
      )}
    />
  );
}

export default FormTextField;
