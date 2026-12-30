import {ArrowDownRight,ArrowUpRight,Download,MapPin,CodeXml,Cpu,ArrowUp,Mountain,Radio,AudioLines} from 'lucide-react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
const projects=[
 [Mountain,'WanderLust','Full-stack','I built an Airbnb-inspired travel platform with a responsive HTML, CSS and JavaScript interface. A Node.js backend handles API requests, authentication and sessions. I designed MongoDB models for profiles, bookings and listings.'],
 [Radio,'ESP32-CAM Spy Robot','Embedded / IoT','I programmed a surveillance robot to stream live video to a remote operator. I built a web interface for wireless steering using a client-server design and debugged communication and control issues from browser to microcontroller.'],
 [AudioLines,'Spotify Clone','Front-end','I built a music player with HTML, CSS and JavaScript, including animated interactions, playback controls and playlist management.']
]
const skills=[
 ['Programming','Java, Python, C++'],
 ['Embedded & communication','ESP32 and microcontroller programming, IoT, wireless communication, real-time data and video streaming, web-based remote control'],
 ['Software engineering','Object-oriented programming, data structures and algorithms, structured development, debugging and testing'],
 ['Data & backend','DBMS, MongoDB, Node.js'],
 ['Tools','Visual Studio Code, Windows'],
 ['Working style','Team collaboration, clear communication and a systematic approach to independent work']
]
function Hero(){
 useGSAP(()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.from('.intro > *',{opacity:0,y:16,duration:.6,stagger:.07})},[])
 return <header><div className="intro">
 <small><MapPin size={16}/> Dhule, India</small>
 <h1>Anuj Shah<span>.</span></h1>
 <h3>Software & Embedded Systems Engineer</h3>
 <p>I build web applications and connected devices, from travel platforms to robots you can steer from a browser.</p>
 <div className="actions"><a className="button" href="#work">View projects <ArrowDownRight/></a><a download href="/Anuj-Shah-Resume.png"><Download/> Résumé</a></div></div>
 <div className="portrait"><img src="/anuj.png" alt="Anuj Shah"/><CodeXml/><Cpu/></div></header>
}
export default function App(){
 return <main id="top">
 <nav><a className="logo" href="#top">AS<span>.</span></a><div><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#about">About</a></div><a className="contact" href="#contact">Get in touch <ArrowUpRight/></a></nav>
 <Hero/>
 <section id="work"><h2>Selected projects<span>.</span></h2><div className="grid">{projects.map(([Icon,title,type,body],i)=><article key={title}><div className={'art art'+i}><Icon strokeWidth={1.4}/></div><small>{type}</small><h3>{title}</h3><p>{body}</p></article>)}</div></section>
 <section id="skills"><h2>Skills<span>.</span></h2>{skills.map(([title,body])=><div className="row" key={title}><b>{title}</b><p>{body}</p></div>)}</section>
 <section id="about"><h2>About me<span>.</span></h2>
 <div className="row"><small>Dec 2024 – Jan 2025</small><div><h3>Industrial Intern</h3>Integral Cable and Interconnect LLP<p>I improved inventory management by 15% through structured data tracking. I also automated raw material procurement to reduce errors and improve efficiency.</p></div></div>
 <div className="row"><small>Nov 2022 – Jun 2026</small><div><h3>B.E. in Electronic and Telecommunication Engineering</h3>STES Sinhgad College of Engineering, Pune · CGPA 7.11<p>Coursework included data structures and algorithms, object-oriented programming, DBMS, embedded systems and communication.</p></div></div>
 <div className="row"><b>Certifications & activities</b><p>Spoken Tutorial Project Certification in Java<br/>Smart India Hackathon participant · Team-based problem solving</p></div>
 <div className="row"><b>Interests</b><p>Cycling and lawn tennis</p></div></section>
 <section id="contact"><h2>Get in touch<span>.</span></h2><footer><a href="mailto:anujvshah13@gmail.com">anujvshah13@gmail.com <ArrowUpRight/></a><a href="tel:+919405408865">+91 9405408865</a><a href="https://linkedin.com/in/anujshah137">LinkedIn <ArrowUpRight/></a><a href="#top">Back to top <ArrowUp/></a></footer></section>
 </main>
}
