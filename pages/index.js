import { Container, Box, Heading, Image, useColorModeValue, Link, Button, SimpleGrid, Icon, List, ListItem } from '@chakra-ui/react'
import Section from '../components/section'
import Paragraph from '../components/paragraph'
import NextLink from 'next/link'
import Layout from '../components/layouts/article'
import { ChevronRightIcon } from '@chakra-ui/icons'
import { BioSection, BioYear } from '../components/bio'
import { GridItem } from '../components/grid-item'
import {IoLogoGithub, IoLogoLinkedin, IoLogoTwitter, IoCodeSlashSharp, IoLogoInstagram, IoLogoFacebook} from 'react-icons/io5'
import {SiCodewars} from 'react-icons/si'

const Page = () => {
   return (
	   <Layout> 
      	<Container>
      	<Box borderRadius = "lg" bg = {useColorModeValue('whiteAlpha.500', 'whiteAlpha.200')} p = {3}mb = {6} align = "center">
	   		Ciao, I&apos;m darkksilver 😊
		</Box> 

		<Box display = {{md: 'flex'}}>
			<Box flexGrow = {1}>
				<Heading as = "h2" variant = "page-title">
					Edward (An Le) Hoang
				</Heading>
					<p>Someone who loves tweaking ^^ </p>
			</Box>
			<Box flexShrink ={0} mt = {{base: 4, md: 0}} ml = {{md: 6}} align = "center">
				<Image borderColor = "whiteAlpha.800" 
				borderWidth = {2} 
				borderStyle = "solid" 
				maxWidth = "100px" 
				display = "inline-block" 
				borderRadius = "full" 
				src = "/images/works/313399247_838445017471755_6919188797051574394_n.jpg" 
				alt = "profile image"
				/>
			</Box>
		</Box>

		<Section delay = {0.1}>
			<Heading as = "h3" variant = "section-title">
				My brief introduction 
			</Heading>
			<Paragraph>
					I'm a junior taking a bachelor's degree in Artificial Intelligence at FPT University as well as a competitive programmer, who is really intrigued by analyzing algorithms and data structures problems. Over the years, I've gained some experience in C++, Python, Java, Data structures & Algorithms, bash, git, and, most importantly, Deep Learning. At this juncture, Quantum Machine Learning is really fascinating to me and I'm trying my best to extend my knowledge in this field.

			</Paragraph>
			<Box align = "center" my = {4}>
				<NextLink href = "/works">
					<Button rightIcon = {<ChevronRightIcon />} colorScheme = "teal">
						My portfolio
					</Button>
				</NextLink>
			</Box>
		</Section>

		<Section delay = {0.2}>
			<Heading as = "h3" variant = "section-title"> 
				Bio 
			</Heading>
			<BioSection>
				<BioYear>2002</BioYear>
				I was born in Thanh Hoa (province), Vietnam.
				
			</BioSection>

			<BioSection>
				<BioYear>2017</BioYear>
				Student, LeLoi highschool.
				
			</BioSection>

			<BioSection>
				<BioYear>2019</BioYear>
				Aministrator, Toanmath.com

			</BioSection>

			<BioSection>
				<BioYear>2020</BioYear>
				Graduate, LeLoi highschool.
				
			</BioSection>

			<BioSection>
				<BioYear>2020</BioYear>
				Student, Bachelor of Computer Science, concentrate on Artificial Intelligence - FPT university (class of 2024).
				
			</BioSection>

			<BioSection>
				<BioYear>2022</BioYear>
				Contestant, ACM-ICPC Vietnam National Contest 2021.

			</BioSection>

			<BioSection>
				<BioYear>2022</BioYear>
				Volunteer,{' '}
				<Link href = "https://vnoi.info/">
					Viet Nam Olympiad in Informatics Community.
					
				</Link>
			</BioSection>

			<BioSection>
				<BioYear>2022</BioYear>
				Researcher,{' '}
				<Link href = "https://www.facebook.com/fptunilab">
					FPT SAP Laboratory (Computer Vision).
					
				</Link>
			</BioSection>

			<BioSection>
				<BioYear>2022</BioYear>
				Administrator, Organization Supervisor and Advisor{' '}
				<Link href = "https://www.facebook.com/code.mely">
					Code mely.
					
				</Link>
			</BioSection>

			<BioSection>
				<BioYear>2022</BioYear>
				Volunteer,{' '}
				<Link href = "https://bedaoteam.github.io/?fbclid=IwAR3_jWcy1xcbmJBhcVjYYEYnMOAjbbSVxYU1Es0d-Qpbq2WM6W9qMwnrL80">
					Bedao contest.
					
				</Link>
			</BioSection>

			<BioSection>
				<BioYear>2022</BioYear>
				Moderator,{' '}
				<Link href = "https://vnoi.info/">
					Viet Nam Olympiad in Informatics Community.
					
				</Link>
			</BioSection>

			<BioSection>
				<BioYear>2022</BioYear>
				Machine Learning Engineer Intern
			</BioSection>

		</Section>
		
		<Section delay = {0.3}>
			<Heading as= "h3" variant = "section-title">
				Fields of interest:

			</Heading>
			<List>
				<ListItem>
					- Algorithms optimization
					
				</ListItem>
				<ListItem>
					- Recurrent Neural Network
					
				</ListItem>
				<ListItem>
					- Quantum Machine Learning
					
				</ListItem>
				<ListItem>
					- Embedded System integrated with AI
					
				</ListItem>
				<ListItem>
					- Data Structures & Algorithms

				</ListItem>
				<ListItem>
					- Version control using git
					
				</ListItem>
				<ListItem>
					- Bash commands
					
				</ListItem>
			</List>
		</Section>

		<Section delay = {0.3}>
			<Heading as= "h3" variant = "section-title">
				My hobbies
			</Heading>
			<Paragraph>
				Plastic modeling, Logic quizzes solving, Photographing, Coding, Reading, Bike riding, Music appreciating
			</Paragraph>
		</Section>
		<Section delay = {0.3}>
			<Heading as = "h3" variant = "section-title">
				On the Internet
			</Heading>
			<List>
				<ListItem>
					<Link href = "https://discord.com/invite/yU5tcTjG" target = "_blank">
						<Button variant="ghost" colorScheme="teal" leftIcon = {<Icon as = {IoCodeSlashSharp}/>}>From VNOI with ❤️</Button>
					</Link>
				</ListItem>
				<ListItem>
					<Link href = "https://www.codewars.com/users/lehoangan2906" target = "_blank">
						<Button variant="ghost" colorScheme="teal" leftIcon = {<Icon as = {SiCodewars}/>}>@lehoangan2906</Button>
					</Link>
				</ListItem>
				<ListItem>
					<Link href = "https://www.facebook.com/le.hoangan.182940/" target = "_blank">
						<Button variant="ghost" colorScheme="teal" leftIcon = {<Icon as = {IoLogoFacebook}/>}>@lehoangan</Button>
					</Link>
				</ListItem>
				<ListItem>
					<Link href = "https://www.linkedin.com/in/an-le-hoang/" target = "_blank">
						<Button variant="ghost" colorScheme="teal" leftIcon = {<Icon as = {IoLogoLinkedin}/>}>@Edward_Hoang</Button>
					</Link>
				</ListItem>
				<ListItem>
					<Link href = "https://github.com/lehoangan2906" target = "_blank">
						<Button variant = "ghost" colorScheme = "teal" leftIcon = {<Icon as = {IoLogoGithub}/>}>@darkksilver</Button>
					</Link>
				</ListItem>
			</List>
		</Section>
    </Container>
	</Layout>
   )
}

export default Page
