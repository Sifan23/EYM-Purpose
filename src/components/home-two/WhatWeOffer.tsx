import React from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Button,
  Divider,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import PsychologyIcon from "@mui/icons-material/Psychology";

const WhatWeOffer = () => {
  return (
    <Box className="bg-[#E7BFAA] min-h-screen py-4">
      <Container maxWidth={false} sx={{ padding: 0 }}>
        <Typography
          style={{
            marginTop: "-0.5rem",
            marginBottom: "rem",
            textAlign: "left",
            fontSize: "50px",
            fontFamily: "Cormorant Garamond Light",
          }}
          variant="h2"
          className="font-serif text-[#59637E] mb-10"
        >
          WHAT WE OFFER
        </Typography>
        <Box
          sx={{
            width: "100%",
            height: "1px",
            backgroundColor: "#59637E",
            marginBottom: "2rem",
          }}
        />
        <Grid
          container
          spacing={0}
          columns={12}
          // sx={{ borderColor: "#59637E", borderRight: 1 }}
        >
          <Grid
            item
            xs={12}
            md={3.8}
            sx={{
              borderRight: "1px solid #59637E",
              padding: "0 16px",
            }}
          >
            <Typography
              variant="h3"
              style={{
                fontSize: "44px",
                fontFamily: "Cormorant Garamond Light",
                marginTop: "4rem",
              }}
              className="text-[#59637E] mb-4"
            >
              3 Tier Assessment
            </Typography>
            <Button
              style={{
                fontSize: "30px",
                fontFamily: "Cormorant Garamond Light",
                color: "#59637E",
                textTransform: "none",
              }}
              variant="text"
              className=" mb-6 hover:underline"
              href="/price-plan"
            >
              Get Started ↘
            </Button>
            <Typography
              className="text-[#59637E]"
              style={{
                fontFamily: "Avenir Light",
                fontSize: "20px",
                marginTop: "6rem",
              }}
            >
              Discover your strengths and career potential with our 3 Tier
              Assessment. Covering Personality, Interest, and Aptitude, it helps
              you understand who you are, what you enjoy, and where you excel.
              Use these insights to make informed education and career decisions
              that align with your talents and passions.
            </Typography>
          </Grid>
          <Grid
            item
            xs={12}
            md={4.2}
            sx={{
              borderRight: "1px solid #59637E",
              padding: "0 16px",
            }}
          >
            <Grid container spacing={4}>
              <Grid item xs={12}>
                <Box
                  className="flex flex-row items-center p-4"
                  sx={{
                    height: "150px",
                    borderBottom: "1px solid #59637E",
                    justifyContent: "flex-start",
                    textAlign: "left",
                  }}
                >
                  <Typography
                    className="text-lg text-[#59637E]"
                    style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
                  >
                    <span style={{ marginRight: "20px" }}>01</span> PERSONALITY
                    (MBTI)
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box
                  className="flex flex-row items-center p-4"
                  sx={{
                    height: "150px",
                    borderBottom: "1px solid #59637E",
                    justifyContent: "flex-start",
                    textAlign: "left",
                  }}
                >
                  <Typography
                    className="text-lg text-[#59637E]"
                    style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
                  >
                    <span style={{ marginRight: "20px" }}>02</span> INTEREST
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box
                  className="flex flex-row items-center p-4"
                  sx={{
                    height: "150px",
                    justifyContent: "flex-start",
                    textAlign: "left",
                  }}
                >
                  <Typography
                    className="text-lg text-[#59637E]"
                    style={{ fontFamily: "Avenir Light", fontSize: "26px" }}
                  >
                    <span style={{ marginRight: "20px" }}>03</span> APTITUDE
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12} md={4} sx={{ padding: "0 16px" }}>
            {/* Additional content can be added here */}
            <div className="flex justify-center items-center p-4">
              <img
                className="w-100 h-50 object-cover rounded-tl-full rounded-tr-full rounded-bl-full rounded-br-full"
                src="/assets/img/landing/career.jpg"
                alt="offer"
              />
            </div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default WhatWeOffer;
