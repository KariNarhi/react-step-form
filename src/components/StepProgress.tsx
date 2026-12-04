import Box from "@mui/material/Box";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";

import { visuallyHidden } from "./visuallyHidden";

const labels = ["Details", "Personal", "Confirm"];

// `activeStep` is zero-based; a value past the last step marks all as done.
export function StepProgress({ activeStep }: { activeStep: number }) {
  return (
    <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
      {labels.map((label, index) => (
        <Step key={label} aria-current={index === activeStep ? "step" : undefined}>
          <StepLabel>
            {label}
            {index < activeStep && <Box component="span" sx={visuallyHidden}> (completed)</Box>}
            {index === activeStep && <Box component="span" sx={visuallyHidden}> (current)</Box>}
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}

export default StepProgress;
