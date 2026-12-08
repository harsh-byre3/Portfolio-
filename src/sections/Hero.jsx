// @ts-nocheck
import { Button } from "../components/Button";
import { ArrowRight, ChevronDown, Github, Linkedin, Twitter, Download } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  "Java",
  "C",
  "Spring Boot",
  "Hibernate",
  "JDBC",
  "REST APIs",
  "Spring Security",
  "React.js",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "MySQL",
  "SQL",
  "Git",
  "GitHub",
  "Postman",
  "Maven",
  "JWT Authentication",
  "OpenAI API",
];



const floatingDots = Array.from({ length: 30 }, () => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: `${15 + Math.random() * 20}s`,
  delay: `${Math.random() * 5}s`,
}));

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      
      {/* BG */}
      <div className="absolute inset-0">
        
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingDots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration} ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left column */}
          <div className="space-y-8">
            
            {/* Badge */}
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Java Full Stack Developer
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Crafting <span className="text-primary glow-text">Digital</span>
                <br />
                experiences with
                <br />
                <span className="font-serif italic font-normal text-white">
                  precision.
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I’m Harshal Honade, a Computer Engineering graduate and Java
                Full Stack Developer with hands-on experience building
                full-stack web applications using Java, Spring Boot, React.js,
                and MySQL.
              </p>
            </div>

            {/* CTA Buttons */}
           {/* CTA Buttons */}
<div className="flex flex-wrap items-center gap-4 animate-fade-in animation-delay-300">
  
  <a href="#contact">
    <Button size="lg">
      Contact Me <ArrowRight className="w-5 h-5 ml-2" />
    </Button>
  </a>

  <a
    href="/Portfolio-/Harshal_Honade_Resume.pdf"
    download="Harshal_Honade_Resume.pdf"
  >
    <AnimatedBorderButton>
      <Download className="w-5 h-5" />
      Download CV
    </AnimatedBorderButton>
  </a>

</div>
            {/* Social Links */}
            <div className="flex items-center gap-4  animate-fade-in animation-delay-400">
               <span className="text-sm text-muted-foreground">Follow Me: </span>
               {[{icon: Github, href: "https://github.com/harsh-byre3"},
                  {icon:Linkedin, href: "https://www.linkedin.com/in/harshal-honade-568087369/"},
                  {icon: Twitter, href: "#"}
               ].map((social, index) => (
                  <a key={index} href={social.href} className="p-2 rounded-full gla hover:bg-primary/10 hover:text-primary transition-all duration-300">
                     {<social.icon className="w-5 h-5"/>} </a>
               ))}
            </div>

          </div>

          {/* Right column (You can add image or illustration here) */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0
              rounded-3xl bg-gradient-to-br
              from-primary/30 via-transparent
              to-primary/10 blur-2xl animate-pulse"
              />
               <div className="relative glass rounded-3xl p-2 glow-border">
               <img src="/Portfolio-/profile-photo1.png" alt="Harshal Honade" className="w-full aspect-[4/5] object-cover rounded-2xl" 
               />
               {/*Floating badge*/}
               <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"/>
                  <span className="text-sm font-medium">Available for Work</span>
                </div>
               </div>
               {/*Stats Badge */}
               <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                <div className="text-xl  text-muted-foreground">Fresher</div>
               </div>
           </div>
            </div>
          </div>

        </div>
        {/*Skills Scetion */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">Technologies I work with</p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee">
             {[...skills, ...skills].map((skill,idx)=>(
              <div key={idx} className="flex-shrink-0 px-8 py-4">
                <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">{skill}</span></div>
             )
            )}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2
      animate-fade-in animation-delay-800">
        <a 
        href="#about"
        className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary">
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce"/>

        </a>

      </div>

    </section>
  );
};