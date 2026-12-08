// @ts-nocheck

import { Button } from "../components/Button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const navlinks = [
   {href:"#", label:"Home"}, 
{href:"#about", label:"About"},
{href:"#experience", label:"Experience"},
{href:"#projects", label:"Projects"},
{href:"#certifications", label:"Certifications"},
{href:"#contact", label:"Contact"},

]

export const Navbar = () => {

   const[isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
   const[isScrolled, setIsScrolled] = useState(false);

   useEffect(()=>{
      const handelScroll = () =>{
       setIsScrolled(window.scrollY > 50);
      }
      window.addEventListener("scroll",handelScroll);

      return () => window.removeEventListener("scroll",handelScroll);

   }, [])
   return (<header className={`fixed top-0 left-0  right-0 transition-all duration-500 ${
      isScrolled ? "glass-strong py-3" : "bg-transparent py-5"

   } z-50`}>
      <nav className="container mx-auto px-5 flex items-center justify-between">
         <a href='#' className="text-xl font-bold tracking-tight hover:text-primary"> 
            HNH<span className="text-primary">Dev</span>
         </a>
         {/* Desktop Nev*/}
         <div className="hidden md:flex items-center gap-1">
            <div className="glass rounded-full px-2 py-1 flex item-center gap-1">
            {navlinks.map((link, index) => (
               <a href={link.href} key={index} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">{link.label}</a>
            ))}
            </div>
         </div>
         {/*CTA Button*/}
         <div className="hidden md:block">
              <a href="#contact">
            <Button size="sm">Contact Me</Button>
            </a>
         
            </div>

            {/*Mobile Menu Button*/}
            <button className="md:hidden p-2 text-foreground cursor-pointer" 
            onClick={() => setIsMobileMenuOpen(prev => !prev)}>
          {isMobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
            </button>
      </nav>

      {/*Mobile Menu*/}
     {isMobileMenuOpen &&( <div className="md:hidden glass-strong animate-fade-in">
         <div className="container mx-auto px-6 py-6 flex flex-col gap-4">  
            {navlinks.map((link, index) =>
             (
               <a href={link.href} key={index} 
               onClick={() => setIsMobileMenuOpen(false)}
               className="text-lg text-muted-foreground hover:text-foreground py-3">{link.label}</a>
            ))}
            
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full">
                  Contact Me
                </Button>
              </a>
              </div>

      </div>
   )}
   </header>);
   };