import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CheckCircleOutlined from "@mui/icons-material/CheckCircleOutlined";

export function Success() {
  return (
    <Box sx={{ textAlign: "center", py: 2 }}>
      <CheckCircleOutlined color="primary" sx={{ fontSize: 96, mb: 1 }} />
      <Typography variant="h4" component="h2" tabIndex={-1} sx={{ mb: 1 }}>
        Success
      </Typography>
      <Typography variant="h6" component="p" sx={{ mb: 1 }}>
        Submit successful
      </Typography>
      <Typography color="text.secondary">
        You will get an email with confirmation and further instructions
      </Typography>
    </Box>
  );
}

export default Success;
