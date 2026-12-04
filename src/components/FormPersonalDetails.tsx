import type { SubmitEvent } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FormTextField from "./FormTextField";
import StepActions from "./StepActions";

interface Props {
  onNext: () => void;
  prevStep: () => void;
}

export function FormPersonalDetails({ onNext, prevStep }: Props) {
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <Typography variant="h4" component="h2" tabIndex={-1} sx={{ mb: 3 }}>
        Enter Personal Details
      </Typography>
      <Stack spacing={1}>
        <FormTextField
          name="occupation"
          label="Occupation"
          placeholder="Enter Your Occupation"
        />
        <FormTextField
          name="city"
          label="City"
          placeholder="Enter Your City"
          autoComplete="address-level2"
        />
        <FormTextField
          name="bio"
          label="Bio"
          placeholder="Enter Your Bio"
          multiline
        />
      </Stack>
      <StepActions onBack={prevStep} />
    </form>
  );
}

export default FormPersonalDetails;
