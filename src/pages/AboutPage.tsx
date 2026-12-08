import React from 'react';
import { About } from '../components/About';
import { Education } from '../components/Education';
import { Achievements } from '../components/Achievements';

export const AboutPage: React.FC = () => {
  return (
    <>
      <About />
      <Education />
      <Achievements />
    </>
  );
};
