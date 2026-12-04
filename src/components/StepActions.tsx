import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

interface Props {
  onBack?: () => void;
  continueLabel?: string;
}

export function StepActions({ onBack, continueLabel = "Continue" }: Props) {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        mt: 3,
        justifyContent: onBack ? "space-between" : "flex-end"
      }}
    >
      {onBack && (
        <Button
          type="button"
          variant="outlined"
          color="secondary"
          onClick={onBack}
        >
          Back
        </Button>
      )}
      <Button type="submit" variant="contained" color="primary">
        {continueLabel}
      </Button>
    </Stack>
  );
}

export default StepActions;
