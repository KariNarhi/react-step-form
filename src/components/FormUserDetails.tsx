import type { SubmitEvent } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FormTextField from "./FormTextField";
import StepActions from "./StepActions";

interface Props {
  onNext: () => void;
}

export function FormUserDetails({ onNext }: Props) {
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <Typography variant="h4" component="h2" tabIndex={-1} sx={{ mb: 3 }}>
        Enter User Details
      </Typography>
      <Stack spacing={1}>
        <FormTextField
          name="firstName"
          label="First Name"
          placeholder="Enter Your First Name"
          autoComplete="given-name"
        />
        <FormTextField
          name="lastName"
          label="Last Name"
          placeholder="Enter Your Last Name"
          autoComplete="family-name"
        />
        <FormTextField
          name="email"
          label="Email"
          placeholder="Enter Your Email"
          type="email"
          autoComplete="email"
        />
      </Stack>
      <StepActions />
    </form>
  );
}

export default FormUserDetails;
