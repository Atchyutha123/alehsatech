import React from 'react'
import "./OurMission.css"
import lady from "../public/lady-ceo.jpg"
import { useNavigate } from 'react-router-dom';
import { HeartHandshake, Users, BarChart3, Award, GraduationCap } from "lucide-react";

const OurMission = () => {
    const navigate = useNavigate()
  return (
    <div className='ourmission'>
        <div className='ourmission-1'>
            <h1>Our Mission at <span>AlEhsa Softech</span></h1>
            <p>At AlEhsa Softech, our mission is to design, develop, and deliver next-generation safety and security solutions that:</p>
            <ul>
                <li>Empower individuals and communities to live boldly and fearlessly</li>
                <li><strong>Accelerate market growth </strong> through innovative technology and a deep focus on customer needs</li>
                <li><strong>Cultivate a culture of trust,</strong> inclusivity, and social responsibility</li>
                <li><strong>Adapt and evolve our offerings </strong>to meet the ever-changing landscape of safety challenges</li>
                <li><strong>Forge lasting relationships </strong>with customers, partners, and stakeholders through transparency, reliability, and unmatched support</li>
            </ul>
        </div>
        <div className='ourmission-2'>
            <h3>We are committed to:</h3>
            <ul>
                <li><strong>Investing in cutting-edge research and development </strong> to lead innovation</li>
                <li><strong>Collaborating with aligned organizations </strong> to amplify our reach and impact</li>
                <li><strong>Measuring success</strong>  not just by numbers, but by <strong>customer satisfaction</strong> , market influence, and meaningful social contribution</li>
            </ul>
            <p>Through this mission, we aspire to become the <strong>trusted leader in safety and security technology,</strong> delivering growth, value, and positive change for the communities we serve.</p>
        </div>

        <div className='ourmission-3'>
            <div className='ourmission-3-1'>
                <div className='ourmission-3-2'>
                    <img src={lady} />
                </div>
                <div className='ourmission-3-3'>
                    <p>I am happy to know you that 300+ projects done successfully</p>
                    <div className='ourmission-3-4'>
                        <button onClick={()=> navigate("/AboutUs")}>Learn More →</button>
                    </div>
                </div>
            </div>
            <div className='ourmission-3-5'>
                <h4>values</h4>
                <div className='ourmission-3-6'>
                    <p>→ Business conduct Ethics without compromising</p>
                    <p>→ Integrity and Transparency demonstration in our actions</p>
                    <p>→ Diversity in our workforce</p>
                    <p>→ Excellence in our work products</p>
                </div>
                <h4>Culture</h4>
                <div className='ourmission-3-7'>
                    <div className='ourmission-3-8'>
                        <div className='ourmission-3-10'>
                            <span>❤️</span>
                        </div>
                        <div className='ourmission-3-9'>
                            <h3>Purpose-Driven Values</h3>
                            <p>Our mission and core values guide our actions, fostering a meaningful and impactful environment for every team member.</p>
                        </div>
                    </div>
                    <div className='ourmission-3-8'>
                        <div className='ourmission-3-10'>
                            <span>👥</span>
                        </div>
                        <div className='ourmission-3-9'>
                            <h3>Collaborative Spirit</h3>
                            <p>We believe in open communication and mutual support. Teams work cross-functionally, share knowledge, and celebrate collective wins.</p>
                        </div>
                    </div>
                    <div className='ourmission-3-8'>
                        <div className='ourmission-3-10'>
                            <span>📊</span>
                        </div>
                        <div className='ourmission-3-9'>
                            <h3>Empowered Leadership</h3>
                            <p>Our leadership style is transparent, inclusive, and growth-oriented—encouraging initiative and valuing every voice.</p>
                        </div>
                    </div>
                    <div className='ourmission-3-8'>
                        <div className='ourmission-3-10'>
                            <span>🏅</span>
                        </div>
                        <div className='ourmission-3-9'>
                            <h3>Recognition & Rewards</h3>
                            <p>We celebrate excellence. From everyday contributions to big milestones, we recognize and reward those who go above and beyond.</p>
                        </div>
                    </div>
                    <div className='ourmission-3-8'>
                        <div className='ourmission-3-10'>
                            <span>🎓</span>
                        </div>
                        <div className='ourmission-3-9'>
                            <h3>Growth & Learning</h3>
                            <p>We invest in professional development through training, mentorship, and continuous learning opportunities that help employees thrive.</p>
                        </div>
                    </div>
                </div>
                <p>Together, we’re building a culture where people feel valued, ideas are heard, and innovation flourishes.</p>
            </div>
        </div>

    </div>
  )
}

export default OurMission