import { Container, Heading, SimpleGrid, Divider } from "@chakra-ui/react";
import Section from '../components/section'
import { GridItem } from "../components/grid-item";
import { WorkGridItem } from "../components/grid-item";
import Layout from "../components/layouts/article";

import thumbfpt from '../public/images/works/fpt.png'
import thumbvnoi from '../public/images/works/Screenshot 2022-12-15 at 21.44.25.png'
import thumbbedao from '../public/images/works/319630955_471466305043331_7698908542795191_n.jpg'

import project1 from '../public/images/contents/calculator.png'
import project2 from '../public/images/contents/Screenshot+2022-08-10+at+15.58.02.png'
import project3 from '../public/images/contents/51gceMb0zSL._AC_SY780_.jpg'
import project4 from '../public/images/contents/1488-human-pose-estimation-ai-fitness.png'
import project5 from '../public/images/contents/s4img2.png'
import project6 from '../public/images/contents/1_7cuAqjQ97x1H_sBIeAVVZg.png'
import project7 from '../public/images/contents/81gm17Art8L.jpg'
import project8 from '../public/images/contents/Screenshot 2022-12-15 at 21.30.32.png'

const Works = () => (

    <Layout title="Works">

      <Container>

        <Heading as="h3" fontSize={20} mb={4}>
          Works
        </Heading>
  
        <SimpleGrid columns={[1, 1, 2]} gap={6}>
          <Section>
            <WorkGridItem id="FPT" title="Student" thumbnail={thumbfpt}>
                I am a student at FPT University, major in Computer Science and Aritificial Intelligence.
            </WorkGridItem>
          </Section>
        </SimpleGrid>

        <SimpleGrid columns={[1, 1, 2]} gap={6}>
          <Section>
            <WorkGridItem id="VNOI" title="Moderator" thumbnail={thumbvnoi}>
                I am volunteering at Vietnam Olympiads in Informatics community.
            </WorkGridItem>
          </Section>
        </SimpleGrid>

        <SimpleGrid columns={[1, 1, 2]} gap={6}>
          <Section>
            <WorkGridItem id="Bedao" title="Designer" thumbnail={thumbbedao}>
                I am volunteering at Bedao contest - a team of individuals who love competitive programming in particular and coding in general.
            </WorkGridItem>
          </Section>
        </SimpleGrid>
  
        <Section delay={0.2}>
          <Divider my={6} />
  
          <Heading as="h3" fontSize={20} mb={4}>
            Projects
          </Heading>
        </Section>
  
        <SimpleGrid columns={[1, 1, 2]} gap={6}>
          <Section delay={0.3}>
            <WorkGridItem id="project1" thumbnail={project1} title="Calculator with Graphic User Interface using Python">
                https://github.com/lehoangan2906/Playground/tree/main/calculator
            </WorkGridItem>
          </Section>

          <Section delay={0.3}>
            <WorkGridItem
              id="project2"
              thumbnail={project2}
              title="Text to images application using Stable Diffusion"
              href = "https://bit.ly/Text-to-images-using-Stable-Diffusion"
            >
               I created an application that capable of generating images from texts with the help of Stable Diffusion - an open source SOTA model for text to image generation from Stability AI. My project was done with the help of Pytorch, Tkinter.
            </WorkGridItem>
          </Section>

          <Section delay={0.3}>
            <WorkGridItem id="project3" thumbnail={project3} title="AI model to play Super Mario Bros using Reinforcement Learning">
            I created a system to learn and play Super Mario using Reinforcement Learning. My project was done with the help of Pytorch, OpenAI Gym, gym super-mario-bros, Nes Py, PPO algorithm.
            </WorkGridItem>
          </Section>

        <Section delay={0.3}>
            <WorkGridItem id="project4" thumbnail={project4} title="Personal Fitness assistant application project">
            I have created a system capable of helping practitioners in detecting and fix incorrect fitness poses in real-time. My project was created with the help of Mediapipe-pose technology from google and LSTM network.
            </WorkGridItem>
          </Section>

          <Section delay={0.3}>
            <WorkGridItem id="project5" thumbnail={project5} title="Image to hand drawing picture">
            I created a program that capable of detecting corners and shades of an image and transforming it into a hand-drawing type of image. In this project, I applied python and the library OpenCV.
            </WorkGridItem>
          </Section>

          <Section delay={0.3}>
            <WorkGridItem id="project6" thumbnail={project6} title="Research on Multi-Objective Reinforcement Learning application on recommender system">
            This is my personal research project, the project focuses on finding the multi-objective optimal solution to the recommendation problem using reinforcement learning. The project is currently in the literature review stage.
            </WorkGridItem>
          </Section>

          <Section delay={0.3}>
            <WorkGridItem id="project7" thumbnail={project7} title="Gemstone classification application project">
            Our research team created a system capable of helping people identify gemstones in real-time using a mobile application. This project is an actual, contracted project between our research lab and a company called Foxcode.
            </WorkGridItem>
          </Section>

            <Section delay={0.3}>
            <WorkGridItem id="project8" thumbnail={project8} title="Stock prices trend prediction">
                I used LSTM to predict trend (not values) of stock prices, thereby helping people to make the right analysis and investment.
            </WorkGridItem>
          </Section>

        </SimpleGrid>
      </Container>
    </Layout>
)

export default Works
export { getServerSideProps } from '../components/chakra'
