import React from 'react';
import { Container, Typography, Box, Grid, Button } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import PsychologyIcon from '@mui/icons-material/Psychology';

const WhatWeOffer = () => {
  return (
    <Box className="bg-[#E7BFAA] min-h-screen flex flex-col items-center py-8">
      <Container maxWidth="lg">
        <Typography 
        style={{
            marginTop: '3rem',
            marginBottom: '3rem',
        }}
        fontWeight={900} variant="h2" className="font-serif text-[#50434B] text-center mb-10">
          WHAT WE OFFER
        </Typography>
        <Grid container spacing={8}>
          <Grid item xs={12} md={5}>
            <Typography variant="h4" className="font-serif text-[#50434B] mb-4">
              3 Tier Assessment
            </Typography>
            <Button
              variant="text"
              className="text-lg font-serif text-[#50434B] mb-6 hover:underline"
              href="/sign-up"
            >
              Get Started Now ↘
            </Button>
            <Typography className="text-lg text-[#50434B]">
              Discover your strengths and career potential with our 3 Tier Assessment. Covering Personality, Interest, and Aptitude, it helps you understand who you are, what you enjoy, and where you excel. Use these insights to make informed education and career decisions that align with your talents and passions.
            </Typography>
          </Grid>
          <Grid item xs={12} md={7}>
            <Grid container spacing={4}>
              <Grid item xs={12}>
                <Box className="flex flex-row items-center border border-[#50434B] p-4 rounded-lg">
                  <Typography className="w-1/2 text-lg text-[#50434B]" fontSize={30} fontWeight={900}>
                    01 PERSONALITY (MBTI)
                  </Typography>
                  <Box className="w-1/2 flex justify-center">
                    <PersonIcon style={{ fontSize: '6rem', color: '#50434B' }} />
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box className="flex flex-row items-center border border-[#50434B] p-4 rounded-lg">
                  <Typography className="w-1/2 text-lg text-[#50434B]" fontSize={30} fontWeight={900}>
                    02 INTEREST
                  </Typography>
                  <Box className="w-1/2 flex justify-center">
                    <LightbulbIcon style={{ fontSize: '6rem', color: '#50434B' }} />
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box className="flex flex-row items-center border border-[#50434B] p-4 rounded-lg">
                  <Typography className="w-1/2 text-lg text-[#50434B]" fontSize={30} fontWeight={900}>
                    03 APTITUDE
                  </Typography>
                  <Box className="w-1/2 flex justify-center">
                    <PsychologyIcon style={{ fontSize: '6rem', color: '#50434B' }} />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default WhatWeOffer;
