import { Container, Heading, SimpleGrid, Divider } from "@chakra-ui/react";
import Section from '../components/section'
import { GridItem } from "../components/grid-item";
import Layout from "../components/layouts/article";

import thumbfpt from '../public/images/works/fpt.png'
import project1 from '../public/images/contents/calculator.png'
import project2 from '../public/images/contents/Screenshot+2022-08-10+at+15.58.02.png'
import project3 from '../public/images/contents/51gceMb0zSL._AC_SY780_.jpg'
import project4 from '../public/images/contents/1488-human-pose-estimation-ai-fitness.png'
import project5 from '../public/images/contents/s4img2.png'
import project6 from '../public/images/contents/1_7cuAqjQ97x1H_sBIeAVVZg.png'
import project7 from '../public/images/contents/81gm17Art8L.jpg'

const Works = () => {
    return (
        <Layout>
        <Container>
            <Heading as = "h3" fontsize = {20} mb = {4}>
                Works
            </Heading>

            <SimpleGrid columns = {[1, 1, 2]} gap = {6}>
                <Section delay = {0.2}>
                    <GridItem id="FPT" title="Student" thumbnail={thumbfpt}>
                        I am a student at FPT University, major in Computer Science and Aritificial Intelligence
                    </GridItem>
                </Section>
            </SimpleGrid>

            <Heading as="h3" fontSize={20} mb={4}>
                Projects
            </Heading>

            <SimpleGrid columns = {[1, 1, 2]} gap = {6}>
                <Section delay = {0.2}>
                    <GridItem 
                        id="project1" 
                        title="Calculator with Graphic User Interface using Python" 
                        thumbnail={project1} 
                        href = "https://github.com/lehoangan2906/Playground/tree/main/calculator"
                        />
                </Section>
            </SimpleGrid>

            <SimpleGrid columns = {[1, 1, 2]} gap = {6}>
                <Section delay = {0.2}>
                    <GridItem 
                        id="project2" 
                        title="Text to images application using Stable Diffusion" 
                        thumbnail={project2} 
                        href = "https://bit.ly/Text-to-images-using-Stable-Diffusion"
                        />
                </Section>
            </SimpleGrid>

            <SimpleGrid columns = {[1, 1, 2]} gap = {6}>
                <Section delay = {0.2}>
                    <GridItem 
                        id="project3" 
                        title="AI model to play Super Mario Bros using Reinforcement Learning" 
                        thumbnail={project3} 
                        href = "https://bit.ly/Super-Mario-Bros-Reinforcement-Learning"
                        />
                </Section>
            </SimpleGrid>

            <SimpleGrid columns = {[1, 1, 2]} gap = {6}>
                <Section delay = {0.2}>
                    <GridItem 
                        id="project4" 
                        title="Personal Fitness assistant application project" 
                        thumbnail={project4} 
                        href = "bit.ly/fitness-posture-detection"
                        />
                </Section>
            </SimpleGrid>

            <SimpleGrid columns = {[1, 1, 2]} gap = {6}>
                <Section delay = {0.2}>
                    <GridItem 
                        id="project5" 
                        title="Image to hand drawing picture" 
                        thumbnail={project5} 
                        href = "bit.ly/Image-to-hand-drawing"
                        />
                </Section>
            </SimpleGrid>

            <SimpleGrid columns = {[1, 1, 2]} gap = {6}>
                <Section delay = {0.2}>
                    <GridItem 
                        id="project6" 
                        title="Research on Multi-Objective Reinforcement Learning application on recommender system" 
                        thumbnail={project6} 
                        href = ""
                        />
                </Section>
            </SimpleGrid>

            <SimpleGrid columns = {[1, 1, 2]} gap = {6}>
                <Section delay = {0.2}>
                    <GridItem 
                        id="project7" 
                        title="Gemstone classification application project" 
                        thumbnail={project7} 
                        href = "bit.ly/Gemstone-classification"
                        />
                </Section>
            </SimpleGrid>

        </Container>
        </Layout>
    )
}

export default Works
