import React from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Link,
  IconButton,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import GoogleIcon from "@mui/icons-material/Google";
import TwitterIcon from "@mui/icons-material/Twitter";
import AppleIcon from "@mui/icons-material/Apple";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

// Heart icon with red plus badge
function HeartPlusIcon({ size = 80 }) {
  const badgeSize = size * 0.3;
  return (
    <Box sx={{ position: "relative", display: "inline-flex" }}>
      <FavoriteIcon sx={{ fontSize: size, color: "white" }} />
      <Box
        sx={{
          position: "absolute",
          top: size * 0.05,
          right: size * 0.05,
          width: badgeSize,
          height: badgeSize,
          bgcolor: "#ff4d4f",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          outline: "2px solid white",
        }}
      >
        <AddRoundedIcon sx={{ fontSize: badgeSize * 0.6, color: "white" }} />
      </Box>
    </Box>
  );
}

export default function LoginPage() {
  return (
    <Grid container sx={{ height: "100vh", backgroundColor: "#6f5cc2" }}>
      {/* Left Side */}
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          backgroundColor: "#3b2fa3",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 4,
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <HeartPlusIcon size={90} />
          <Typography
            variant="h6"
            sx={{ mt: 2, maxWidth: 300, lineHeight: 1.5 }}
          >
            Discover the power of personalized health insights and seamless
            tracking with MediTrack.
          </Typography>
        </Box>
      </Grid>

      {/* Right Side */}
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          backgroundColor: "#f5f5f5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 4,
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 360 }}>
          <Typography variant="h5" align="center" gutterBottom>
            Log in
          </Typography>

          <TextField label="Email address" fullWidth margin="normal" />
          <TextField label="Password" type="password" fullWidth margin="normal" />

          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
              backgroundColor: "#4bb0ae",
              "&:hover": { backgroundColor: "#43a1a0" },
            }}
          >
            Log in
          </Button>

          <Box sx={{ textAlign: "right", mt: 1 }}>
            <Link href="#" variant="body2" underline="hover">
              Forgotten password
            </Link>
          </Box>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "gray" }}
          >
            or log in with
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <IconButton>
              <FacebookIcon sx={{ color: "#3b5998" }} />
            </IconButton>
            <IconButton>
              <GoogleIcon sx={{ color: "#DB4437" }} />
            </IconButton>
            <IconButton>
              <TwitterIcon sx={{ color: "#1DA1F2" }} />
            </IconButton>
            <IconButton>
              <AppleIcon sx={{ color: "black" }} />
            </IconButton>
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 3 }}>
            Need an account?{" "}
            <Link href="#" underline="hover">
              Sign up
            </Link>
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  );
}
