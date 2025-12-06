import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ backgroundColor: "#ff8800", color: "#fff", padding: 2, textAlign: "center", marginTop: 4 }}>
      <Typography variant="body1">&copy; 2025 FoodieExpress. All rights reserved.</Typography>
    </Box>
  );
}
