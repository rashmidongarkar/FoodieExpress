import { Box, Typography, Button } from "@mui/material";

export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4">Your Cart</Typography>
      {cart.length === 0 && <p>No items added yet.</p>}

      {cart.map(item => (
        <Box
          key={item.id}
          sx={{
            display: "flex",
            justifyContent: "space-between",
            padding: 1,
            borderBottom: "1px solid #ccc",
            marginTop: 2,
            alignItems: "center"
          }}
        >
          <Typography>{item.name}</Typography>
          <Typography>Qty: {item.quantity}</Typography>
          <Typography>${item.price * item.quantity}</Typography>
          <Button
            color="error"
            variant="contained"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </Button>
        </Box>
      ))}

      <Typography variant="h5" sx={{ marginTop: 3 }}>
        Total: ${total}
      </Typography>
    </Box>
  );
}
