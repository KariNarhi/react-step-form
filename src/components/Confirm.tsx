import type { SubmitEvent } from "react";
import { useFormContext } from "react-hook-form";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import StepActions from "./StepActions";
import type { FormValues } from "../schema";
import { visuallyHidden } from "./visuallyHidden";

interface Props {
  onSubmit: () => void;
  prevStep: () => void;
}

const rows: { field: keyof FormValues; label: string; wide?: boolean }[] = [
  { field: "firstName", label: "First Name" },
  { field: "lastName", label: "Last Name" },
  { field: "email", label: "Email" },
  { field: "occupation", label: "Occupation" },
  { field: "city", label: "City" },
  { field: "bio", label: "Bio", wide: true }
];

export function Confirm({ onSubmit, prevStep }: Props) {
  const { getValues } = useFormContext<FormValues>();
  const values = getValues();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <Typography variant="h4" component="h2" tabIndex={-1} sx={{ mb: 3 }}>
        Confirm User Data
      </Typography>
      <Box
        component="dl"
        sx={{
          m: 0,
          display: "grid",
          gap: 1.5,
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }
        }}
      >
        {rows.map(({ field, label, wide }) => (
          <Box
            key={field}
            sx={{
              gridColumn: wide ? "1 / -1" : undefined,
              px: 2,
              py: 1.5,
              bgcolor: "action.hover",
              border: 1,
              borderColor: "divider",
              borderLeft: 4,
              borderLeftColor: "primary.main",
              borderRadius: 2
            }}
          >
            <Typography
              component="dt"
              variant="caption"
              color="secondary"
              sx={{ display: "block", letterSpacing: "0.12em", textTransform: "uppercase" }}
            >
              {label}
            </Typography>
            <Typography
              component="dd"
              sx={{ m: 0, overflowWrap: "anywhere" }}
            >
              {values[field].trim() || (
                <>
                  <span aria-hidden>—</span>
                  <Box component="span" sx={visuallyHidden}>
                    Not provided
                  </Box>
                </>
              )}
            </Typography>
          </Box>
        ))}
      </Box>
      <StepActions onBack={prevStep} continueLabel="Confirm & Continue" />
    </form>
  );
}

export default Confirm;
