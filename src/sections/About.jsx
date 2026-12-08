import { Code2, Lightbulb, Rocket, User } from "lucide-react";

const highlight =[
   {
      icon: Code2,
      title:"Backend & REST APIs",
      description:
      "Building scalable backend services with Java, Spring Boot, Hibernate, JDBC, and Spring Security.",
   },
    {
      icon: Rocket,
      title:"Frontend Development",
      description:
      "Creating responsive interfaces using React.js, HTML5, CSS3, JavaScript, and Bootstrap.",
   },
    {
      icon: User,
      title:"Database & Security",
      description:
      "Designing MySQL schemas, optimizing SQL queries, and implementing CRUD, JWT auth, and RBAC.",
   },
    {
      icon: Lightbulb,
      title:"Generative AI & Tools",
      description:
      "Integrating LLMs and OpenAI APIs with prompt engineering, Git, Postman, and Maven.",
   },
];



export const About = () => <section id="about" className="py-32 relative overflow-hidden">
   <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
         {/*Left Column */}
         <div className="space-y-8">
            <div className="animate-fade-in">
               <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
            </div>
            <h2 className="text-4xl md:text-5xl  font-bold leading-tight animation-delay-100 text-secondary-foreground">
               Building the future,
               <span className="font-serif italic font-normal text-white"> one component at a time.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
               <p>
                  I'm Harshal Honade, a Computer Engineering graduate from B.D. College of Engineering, Sewagram, Wardha (2022–2026, CGPA: 6.78/10) with hands-on experience developing full-stack web applications using Java, Spring Boot, React.js, and MySQL.
               </p>
               <p>
                  As a Web Developer at Cod Wizard (December 2025 – June 2026), I built frontend interfaces with React.js, HTML, CSS, and JavaScript, developed Java and Spring Boot REST APIs, and integrated MySQL databases with CRUD operations, validation, authentication, and role-based access control.
               </p>
               <p>
                  I have a strong foundation in OOP, Collections, Exception Handling, DBMS, SQL query optimization, JWT authentication, and Generative AI fundamentals (Prompt Engineering, LLM & OpenAI API integration). Fluent in English, Hindi, and Marathi.
               </p>
            </div>
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
               <p className="text-lg font-medium italic text-foreground">
                  "Seeking an opportunity as a Java Full Stack Developer to contribute to real-world software projects, build reliable full-stack solutions, and grow technical expertise."
               </p>
            </div>
         </div>
         {/*Right Column */}
         <div className="grid sm:grid-cols-2 gap-6">
            {highlight.map((item, index) => (
               <div key={index} className="glass p-6 rounded-2xl animate-fade-in" 
               style={{animationDelay:`${(index + 1) * 100}ms`}}>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                     <item.icon className="w-6 h-6 text-primary"/>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
               </div>
            ))}
         </div>
      </div>
   </div>
</section>;