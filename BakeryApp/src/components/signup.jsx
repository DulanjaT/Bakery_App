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
    <>
      <Paper
        sx={{
          bgcolor: "#6495ED",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 0,
        }}
      >
        <Box
          sx={{
            bgcolor: "#3b2fa3",
            justifyContent: "center",
            borderRadius: 5,
            marginLeft: 30,
            marginRight: 30,

            padding: "5rem 2rem 5rem 2rem",
          }}
        >
          <Grid container size={{ sx: 12, md: 12 }} sx={{ height: "100%" }}>
            

            <Grid container
              size={{ sx: 7, md: 7 }} 
              sx={{
                backgroundColor: "#3b2fa3",
                height: "auto",
                color: "white",
                display: "flex",

                alignItems: "center",
                justifyContent: "center",
                p: 4,
                
              }}
            >
              <Box sx={{ textAlign: "center" }}>
                <HeartPlusIcon size={90} />
                <Typography variant="h6" sx={{ mt: 2, lineHeight: 1.5 }}>
                  Discover the power of personalized health insights and
                  seamless tracking with MediTrack.
                </Typography>
              </Box>
            </Grid>

            <Grid container
              size={{ sx: 5, md: 5 }} // half width
              sx={{
                borderRadius:"1rem",
                backgroundColor: "#f5f5f5",
                height: "auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 4,
                
              }}
            >
              <Grid size={{ sx: 12, md: 12}} sx={{marginBottom:3}} >
              <Typography variant="h5" align="center" gutterBottom>
                Log in
              </Typography>
              </Grid>
              <Grid size={{ sx: 12, md: 12}} sx={{marginBottom:1}} >
              <TextField label="Email address" fullWidth  />
              </Grid>
              <Grid size={{ sx: 12, md: 12}} >
              <TextField
                label="Password"
                type="password"
                fullWidth
                
              />
              </Grid>
              <Grid size={{ sx: 12, md: 12}}  >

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
              </Grid>

              <Grid size={{ sx: 12, md: 12}} sx={{textAlign:'right', marginTop:'0.5rem'}}>

              <Link href="#" variant="body2" underline="hover">
                Forgotten password
              </Link>

              </Grid>

              <Grid size={{ sx: 12, md: 12}} sx={{textAlign:'center' ,marginBottom: '0.5rem' }}>

              <Typography
                variant="body2"
                align="center"
                sx={{ mt: 3, color: "gray" }}
              >
                or log in with
              </Typography>

              </Grid>
              

              <Grid size={{ sx: 12, md: 12}} sx={{textAlign:'center'}} >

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

              </Grid>

              <Grid size={{ sx: 12, md: 12}}  >

              <Typography variant="body2" align="center" sx={{ mt: 3 }}>
                Need an account?{" "}
                <Link href="#" underline="hover">
                  Sign up
                </Link>
              </Typography>

              </Grid>
            </Grid>
          </Grid>

          {/* Right column content */}
        </Box>
      </Paper>
    </>
  );
}
