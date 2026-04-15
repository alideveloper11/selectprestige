"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Navbar() {
   const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isEnginesOpen, setIsEnginesOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const engines = [
    { name: "BMW Engines", href: "#" },
    { name: "Land Rover Engines", href: "#" },
    { name: "Range Rover Engines", href: "#" },
  ]

const services = [
  { name: "BMW Head Gasket Replacement", href: "#" },
  { name: "BMW Timing Chain Replacement", href: "#" },
  { name: "BMW Turbo Replacement", href: "#" },
  { name: "BMW Engine Repair", href: "#" },
  { name: "BMW Engine Replacement", href: "#" },
  { name: "BMW Engine Swap", href: "#" },
  { name: "BMW Engine Rebuild", href: "#" },
  { name: "BMW Mechanical Repairs", href: "#" },
];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.svg"
            alt="AgentAI Logo"
            width={91}
            height={53}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/" className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors">
            Home
          </Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors focus:outline-none">
             Engines
            <svg  className="ml-1" width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.33008 7.5L-4.89354e-05 -8.15666e-07L8.66021 -5.85621e-08L4.33008 7.5Z" fill="currentColor" fillOpacity="0.4"/>
            </svg>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {engines.map((engine) => (
                <DropdownMenuItem key={engine.name} asChild>
                  <Link href={engine.href} className="w-full cursor-pointer">
                    {engine.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

           <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors focus:outline-none">
             Services
            <svg  className="ml-1" width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.33008 7.5L-4.89354e-05 -8.15666e-07L8.66021 -5.85621e-08L4.33008 7.5Z" fill="currentColor" fillOpacity="0.4"/>
            </svg>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-66">
              {services.map((service) => (
                <DropdownMenuItem key={service.name} asChild>
                  <Link href={service.href} className="w-full cursor-pointer">
                    {service.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="#" className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors">
            Areas
          </Link>
          <Link href="#" className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors">
            About
          </Link>
          <Link href="#" className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors">
            Gallery
          </Link>
           <Link href="#" className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors">
            Reviews
          </Link>
           <Link href="#" className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors">
            Blog
          </Link>
           <Link href="#" className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors">
            Contact
          </Link>
              <div className="hidden md:flex items-center space-x-4">

          <Button className="bg-primary !font-bold hover:bg-primary text-white rounded-full">        
          <svg className="ml-1" width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.547 1.72748L8.35825 3.25383C9.09037 4.63127 8.7965 6.43825 7.64337 7.64901C7.64337 7.64901 6.24485 9.1177 8.78062 11.7804C11.3156 14.4421 12.7152 12.9745 12.7152 12.9745C13.8684 11.7637 15.5892 11.4551 16.9011 12.2239L18.3547 13.0757C20.3357 14.2365 20.5696 17.1534 18.8285 18.9817C17.7822 20.0802 16.5005 20.9351 15.0836 20.9914C12.6985 21.0864 8.64787 20.4526 4.58462 16.1862C0.521415 11.9198 -0.0822349 7.66662 0.00819009 5.16219C0.0619026 3.67448 0.876002 2.32868 1.92226 1.23012C3.66345 -0.598134 6.44146 -0.352485 7.547 1.72748Z" fill="white"/>
          </svg>
              <span className="!font-extrabold">01375 517170</span>
          </Button>
        </div>
        </div>


        {/* Mobile Menu Button */}
        <button className="md:hidden text-[rgba(17,54,90,0.4)] font-bold" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 py-4">
          <div className="container mx-auto px-4 flex flex-col space-y-4">
            <Link
              href="/"
              className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              HOME
            </Link>
            
            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => setIsEnginesOpen(!isEnginesOpen)}
                className="flex items-center justify-between text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              >
                ENGINES <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isEnginesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isEnginesOpen && (
                <div className="pl-4 flex flex-col space-y-2 border-l-2 border-slate-100 italic">
                  {engines.map((engine) => (
                    <Link
                      key={engine.name}
                      href={engine.href}
                      className="text-slate-600 hover:text-primary transition-colors py-1 text-sm"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {engine.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center justify-between text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              >
                SERVICES <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div className="pl-4 flex flex-col space-y-2 border-l-2 border-slate-100 italic">
                  {services.map((service) => (
                    <Link
                      key={service.name}
                      href={service.href}
                      className="text-slate-600 hover:text-primary transition-colors py-1 text-sm"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="#"
              className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              AREAS
            </Link>
            <Link
              href="#"
              className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              ABOUT
            </Link>
            <Link
              href="#"
              className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              GALLERY
            </Link>
            <Link
              href="#"
              className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              REVIEWS
            </Link>
            <Link
              href="#"
              className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              BLOG
            </Link>
            <Link
              href="#"
              className="text-[rgba(17,54,90,0.4)] font-bold hover:text-primary transition-colors py-2 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              CONTACT
            </Link>
          </div>
           <div className="flex flex-col space-y-2 pt-2 border-t border-slate-200">
               <Button className="w-[90%] mx-auto bg-primary !font-bold hover:bg-primary text-white rounded-full text-white flex items-center justify-center">        
                <svg className="mr-2" width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.547 1.72748L8.35825 3.25383C9.09037 4.63127 8.7965 6.43825 7.64337 7.64901C7.64337 7.64901 6.24485 9.1177 8.78062 11.7804C11.3156 14.4421 12.7152 12.9745 12.7152 12.9745C13.8684 11.7637 15.5892 11.4551 16.9011 12.2239L18.3547 13.0757C20.3357 14.2365 20.5696 17.1534 18.8285 18.9817C17.7822 20.0802 16.5005 20.9351 15.0836 20.9914C12.6985 21.0864 8.64787 20.4526 4.58462 16.1862C0.521415 11.9198 -0.0822349 7.66662 0.00819009 5.16219C0.0619026 3.67448 0.876002 2.32868 1.92226 1.23012C3.66345 -0.598134 6.44146 -0.352485 7.547 1.72748Z" fill="white"/>
                </svg>
                01375 517170
              </Button>
            </div>
        </div>
      )}
    </nav>
  )
}
