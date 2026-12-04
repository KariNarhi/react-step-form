import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { UserForm } from "./components/UserForm";
import { AppThemeProvider } from "./theme/AppThemeProvider";
import type { ThemeName } from "./theme";

interface Props {
  themeName?: ThemeName;
}

export function App({ themeName }: Props) {
  return (
    <AppThemeProvider name={themeName}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5" component="h1">
            Step Form
          </Typography>
        </Toolbar>
      </AppBar>
      <Container component="main" maxWidth="sm" sx={{ my: { xs: 3, sm: 6 } }}>
        <UserForm />
      </Container>
    </AppThemeProvider>
  );
}

export default App;
