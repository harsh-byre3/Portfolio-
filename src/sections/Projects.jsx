
import { ArrowUpRight, Github, Tag, Tags } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";



const projects = [
   {
      title: "Real Estate CRM",
      description:
      "Developed frontend and backend functionality for lead management, implementing CRUD operations, Excel-based lead uploads, frontend-backend data integration, authentication, and role-based access control.",
      image:"/Portfolio-/projects/project2.jpg",
      tags:["Java", "Spring Boot", "React.js", "MySQL"],
      link:"#",
      github:"#"
   },
   {
      title: "CryptoPlace",
      description:
      "Developed a cryptocurrency information application using React.js and an external cryptocurrency API, integrating dynamic API data with reusable UI components and responsive layouts.",
      image:"/Portfolio-/projects/project1.jpg",
      tags:["React.js", "API", "Responsive UI"],
      link:"#",
      github:"#"
   },
  {
  title: "Myers-Briggs Personality Predictor",
  description:
    "Contributed to the frontend and backend of a personality prediction application, building interactive forms and integrating with a machine-learning-based prediction system.",
  image: "/Portfolio-/projects/project3.jpg",
  tags: ["Frontend", "Backend", "Machine Learning", "API"],
  link: "#",
  github: "#"
},
   {
  title: "Modern Portfolio Website",
  description:
    "A personal portfolio website built with React.js and Tailwind CSS to showcase my projects, skills, and experience. It features a responsive design, smooth animations, and a clean modern UI.",
  image: "/Portfolio-/projects/project4.jpg",
  tags: ["React.js", "Tailwind CSS", "Responsive Design"],
  link: "#",
  github: "#"
},
]


export const Projects = () => {
   return <section id="projects" className="py-32 relative overflow-hidden">
      {/*bg glow*/}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"/>
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"/>
   <div className="container mx-auto px-6 relative z-10">
      {/*section header */}
      <div className="text-center mx-auto max-w-3xl mb-16">
         <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
         <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Project that
            <span className="font-serif italic font-normal text-white"> make an impact.</span>
         </h2>
         <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web application to 
            innovation tools that solve real-word problems.
         </p>
      </div>
      {/*Projects Grid */}
      <div className="grid md:grid-cols-2 gap-8">
         {projects.map((project,index)=>(
            <div key={index} className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
             style={{animationDelay:`${(index + 1) * 100}ms`}}>
               {/*Image */}
               <div className="relative overflow-hidden aspect-video">
                  <img src={project.image} alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent
                  opacity-60"/>
                  {/*Overlay Links */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <a href={project.link} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all ">
                        <ArrowUpRight className="w-5 h-5"/>
                     </a>
                     <a href={project.github} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all ">
                        <Github className="w-5 h-5"/>
                     </a>
                     </div>
               </div>
               {/*content */}
               <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                     <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                     <ArrowUpRight
                     className="w-5 h-5 text-muted-foreground
                     group-hover:text-primary
                     group-hover:translate-x-1
                     group-hover:-translate-y-1 transition-all"/>
                  </div>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagindex)=>(
                  <span key={tagindex} className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300">
                     {tag}</span>
                ))}</div>
                  </div>
            </div>
         ))}
      </div>
      {/*View all CTA */}
      
      <div className="text-center mt-12 animate-fade-in animation-delay-500">
       <AnimatedBorderButton>
         View All Projects
         <ArrowUpRight className="w-5 h-5"/>
       </AnimatedBorderButton>
      </div>
      </div>
      </section>;
   };