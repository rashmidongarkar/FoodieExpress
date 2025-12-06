import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Navbar({ onCart, onNavigate }) {
  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "#ff8800" }} // Set AppBar color to orange
    >
      <Toolbar>
        <Typography
          variant="h5"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => onNavigate("home")}
        >
          FoodieExpress
        </Typography>

        <Button color="inherit" onClick={() => onNavigate("home")}>
          Home
        </Button>
        <Button color="inherit" onClick={() => onNavigate("contact")}>
          Contact Us
        </Button>

        <IconButton color="inherit" onClick={onCart}>
          <ShoppingCartIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
