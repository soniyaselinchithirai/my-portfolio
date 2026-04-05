import React from 'react';
import './About.css';

const About = () => {
    const skills = [
        'Python', 'C', 'HTML5', 'CSS3', 'JavaScript',
        'SQL', 'MySQL', 'Git', 'GitHub', 'UI/UX Design', 'Machine Learning'
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="about-content">
                    <div className="about-text">
                        <h3>Get to know me!</h3>
                        <p>
                            I am an AIML student passionate about creating intelligent and visually engaging digital experiences. I love combining machine learning knowledge with UI/UX and graphic design skills to build impactful, user-focused solutions. I am a strong communicator and team player with a focus on problem-solving and innovation.
                        </p>
                        <p>
                            Currently pursuing my B.Tech in Artificial Intelligence and Machine Learning at Kamala Institute Of Technology and Science (Expected Graduation 2027, CGPA: 8.82). Open to exciting new opportunities where I can contribute, learn, and grow as a developer and designer.
                        </p>
                    </div>

                    <div className="skills-section">
                        <h3>My Skills</h3>
                        <div className="skills-container">
                            {skills.map((skill, index) => (
                                <div key={index} className="skill-pill">
                                    {skill}
                                </div>
                            ))}
                        </div>

                        <h3 className="mt-2">Experience</h3>
                        <ul className="timeline">
                            <li>
                                <h4>Google Android Developer Intern</h4>
                                <span>Google | Virtual Internship</span>
                                <p>Developed basic Android applications using Java/Kotlin and Android Studio. Learned UI design, app development concepts, and debugging through hands-on tasks.</p>
                            </li>
                            <li>
                                <h4>Google AI/ML Virtual Intern</h4>
                                <span>Google | Virtual Internship</span>
                                <p>Learned fundamentals of machine learning concepts such as data preprocessing, model building, and evaluation. Worked on basic ML tasks using Python.</p>
                            </li>
                            <li>
                                <h4>Juniper Networks Virtual Intern</h4>
                                <span>Juniper Networks | Virtual Internship</span>
                                <p>Learned basics of networking concepts such as routing, switching, and network security. Completed practical tasks and simulations to understand network operations.</p>
                            </li>
                        </ul>

                        <h3 className="mt-2">Certificates & Hackathons</h3>
                        <ul className="timeline">
                            <li>
                                <h4>Fundamentals of Graphic Designing</h4>
                                <span>Coursera</span>
                            </li>
                            <li>
                                <h4>Trinity Hack-2K26 Hackathon</h4>
                            </li>
                            <li>
                                <h4>IEEEXTRM Hackathon</h4>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;