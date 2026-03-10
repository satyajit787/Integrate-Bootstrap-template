import React, { useState } from "react";
import "./Home.css";
import img1 from "../../assets//banner1.jpg";
import img2 from "../../assets/about-section1.png";
import pythonImg from "../../assets/python.jpg";
import jsImg from "../../assets/javascript.webp";
import javaImg from "../../assets/java.png";

const Home = () => {
    // FAQ STATE
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const cardData = [
        {
            name: "Java",
            discerption: "Master Java for backend, Android apps, and enterprise software.",
            image: javaImg,
            point1: "Object-oriented language",
            point2: "Used in Android apps",
            point3: "Strong in backend dev",
            point4: "High-paying jobs",
        },
        {
            name: "Python",
            discerption: "Start coding with Python great for beginners and used in many fields.",
            image: pythonImg,
            point1: "Easy to learn syntax",
            point2: "Used in AI & Data Science",
            point3: "Great for automation tasks",
            point4: "Strong job demand",
        },
        {
            name: "JavaScript",
            discerption: "Learn JavaScript to build interactive websites and web apps.",
            image: jsImg,
            point1: "Language of the web",
            point2: "Build dynamic websites",
            point3: "Learn ES6 features",
            point4: "Prepares for React",
        },
    ];

    const faqData = [
        {
            question: "Q1: Are the courses on this website certified?",
            answer:
                "Yes, all courses are certified by recognized institutions. You will receive a valid certificate upon completion.",
        },
        {
            question: "Q2: Admission process kaise hota hai?",
            answer:
                "Admission ke liye online form bharna hota hai aur ek short interview hota hai.",
        },
        {
            question: "Q3: What safety measures are in place at the school?",
            answer:
                "The school has CCTV surveillance, security personnel, and strict visitor protocols to ensure student safety at all times.",
        },
        {
            question: "Q4: How do faculty members access teaching resources?",
            answer:
                "Faculty members can access all teaching materials and resources through the staff intranet portal.",
        },
    ];

    const ReviweData = [
        {
            img: "https://randomuser.me/api/portraits/men/32.jpg",
            name: "John Doe",
            ReviweData: "July 15, 2023",
            ReviweCon: "I bought the UltraSlim Laptop and I'm extremely happy with my purchase. The performance is outstanding and the battery life is even better than advertised. TechSphere delivered quickly and the packaging was excellent.",
        },
        {
            img: "https://randomuser.me/api/portraits/women/44.jpg",
            name: "Sarah Johnson",
            ReviweData: "August 2, 2023",
            ReviweCon: "The gaming console I purchased was delivered ahead of schedule! The customer service was exceptional when I had questions about setup. The console itself runs quietly and the graphics are amazing. Highly recommend!",
        },
        {
            img: "https://randomuser.me/api/portraits/men/62.jpg",
            name: "Michael Chen",
            ReviweData: "July 15, 2023",
            ReviweCon: "TechSphere has become my go-to electronics store. Their prices are competitive, but what really stands out is their warranty program and customer support. I feel confident buying expensive electronics from them.",
        },
    ];

    return (
        <main>
            {/* HERO SECTION */}
            <section>
                <img className="banner-image" src={img1} alt="Banner" />
            </section>

            {/* ABOUT SECTION */}
            <section className="about-section ptb-5">                     <div className="d-flex align-items-center justify-content-center" data-aos="fade-up" data-aos-duration={1800}>
                <h2 className="section-title text-center">About us</h2>
            </div>
                <div className="about-item container ">                         <div className="about-text" data-aos="fade-right" data-aos-duration={1000} data-aos-offset={120}>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem earum iste amet corrupti voluptas
                        odit qui reiciendis dignissimos. Excepturi atque velit suscipit cupiditate, debitis iusto
                        dignissimos. Voluptate illum nobis rem. Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Soluta ad consequatur voluptatibus est commodi ratione aspernatur minima, culpa explicabo magni.
                        Alias, voluptatem eligendi iusto quasi maiores tenetur veniam perferendis officiis.</p>
                    <button className=" learn-btn"> <a href="#">Learn More</a></button>
                </div>
                    <div className="about-image" data-aos="fade-left" data-aos-duration={1000} data-aos-offset={120}>
                        <img src={img2} alt="about-image" />
                    </div>
                </div>
            </section>

            {/* COURSES */}
            <section className="course-overview container">
                <div className="d-flex align-items-center justify-content-center mb-5" data-aos="fade-up" data-aos-duration={1000}>
                    <h2 className="section-title text-center">Our Courses</h2>
                </div>
                <div className="course-maincards d-flex align-items-center justify-content-center flex-wrap gap-5">

                    {
                        cardData.map((item, index) => (
                            <li key={index} style={{ listStyle: 'none' }} data-aos="fade-up" data-aos-duration={1000}>
                                <div className="course-card shadow">
                                    <div className="course-image">
                                        <img src={item.image} alt={item.name} />
                                    </div>
                                    <div className="course-text p-3">
                                        <h4 className="card-title mb-3">{item.name}</h4>
                                        <p className="card-description">{item.discerption}</p>
                                        <ul className="card-points">
                                            <li>{item.point1}</li>
                                            <li>{item.point2}</li>
                                            <li>{item.point3}</li>
                                            <li>{item.point4}</li>
                                        </ul>
                                        {/* <button type="button" className="course-view-btn" onClick="admitionBtn()"> */}
                                        <button type="button" className="course-view-btn">
                                            <span className="button__text">Admission</span>
                                            <span className="button__icon text-white"><i className="ri-eye-line" /></span>
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))
                    }


                </div>
                <div className="d-flex align-items-center justify-content-center p-5" style={{ overflow: 'hidden' }}>
                    <button className="view-allcourse-btn" data-aos="fade-up" data-aos-duration={1000}>
                        <span> <a href="./course-page/course.html">View All Courses </a></span>
                    </button>
                </div>
            </section>
            
            {/* FAQ SECTION */}
            <section className="faculty-question ptb-5">
                <div className="container">
                    <div className="d-flex justify-content-center mb-5">
                        <h2 className="section-title text-center">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="d-flex flex-column gap-4 align-items-center">
                        {faqData.map((item, index) => (
                            <div key={index} className="questions-item px-4 py-3">
                                <button
                                    type="button"
                                    onClick={() => toggleFAQ(index)}
                                    className="d-flex justify-content-between w-100 faq-button"
                                >
                                    <p className="m-0">{item.question}</p>
                                    <i
                                        className={`ri-arrow-down-s-line ${openIndex === index ? "rotate-icon" : ""}`}
                                    />
                                </button>

                                {openIndex === index && (
                                    <p className="mt-3 mb-0">{item.answer}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* why choce us */}
            <section className="why-choose-us ptb-5">
                <div className="d-flex align-items-center justify-content-center mb-5">
                    <h2 className="section-title text-center">Why Choose Us?</h2>
                </div>
                <div className="choose-cards">
                    {/* card 1 */}
                    <div className="choose-card d-flex align-items-center justify-content-center flex-column text-center p-4">
                        <div className="choose-icon ">
                            <i className="ri-graduation-cap-fill" />
                        </div>
                        <h3 className="choose-count">5000+</h3>
                        <p className="text-white" style={{ fontSize: '20px', letterSpacing: '3px' }}>Students Trained</p>
                    </div>
                    <div className="choose-card d-flex align-items-center justify-content-center flex-column text-center p-4">
                        <div className="choose-icon ">
                            <i className="ri-award-fill" />
                        </div>
                        <h3 className="choose-count">14+</h3>
                        <p className="text-white" style={{ fontSize: '20px', letterSpacing: '3px' }}>Certification</p>
                    </div>
                    <div className="choose-card d-flex align-items-center justify-content-center flex-column text-center p-4">
                        <div className="choose-icon ">
                            <i className="ri-shake-hands-fill" />
                        </div>
                        <h3 className="choose-count">1700+</h3>
                        <p className="text-white" style={{ fontSize: '20px', letterSpacing: '3px' }}>Companies we know</p>
                    </div>
                    <div className="choose-card d-flex align-items-center justify-content-center flex-column text-center p-4">
                        <div className="choose-icon">
                            <i className="ri-dashboard-line" />
                        </div>
                        <h3 className="choose-count">30+</h3>
                        <p className="text-white" style={{ fontSize: '20px', letterSpacing: '3px' }}>Courses</p>
                    </div>
                </div>
            </section>

            {/* reviews section */}
            <section className="reviews mt-5">
                <div className="container">
                    <div className="d-flex aline-center justify-content-center mb-5" data-aos="fade-up" data-aos-duration={1000}>
                        <h2 className="section-title text-center"> Testimonials </h2>
                    </div>
                    <div className="review-grid d-flex align-items-center justify-content-center flex-wrap gap-4">
                        {ReviweData.map((item, index) => (
                                <div key={index} className="review-card" data-aos="fade-up" data-aos-duration={1400}>
                                    <div className="review-header">
                                        <div className="reviewer-avatar">
                                            <img src={item.img} alt={item.name} />
                                        </div>
                                        <div className="reviewer-info">
                                            <h4>{item.name}</h4>
                                            <div className="review-date">{item.ReviweData}</div>
                                        </div>
                                    </div>
                                    <div className="review-content">
                                        <p>{item.ReviweCon}</p>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </section>

            {/* Admission Open Section */}
            <section className="admission-section ptb-5">
                <div className="container">
                    <div className="row text-center">
                        <div className="d-flex aline-center justify-content-center mb-5">
                            <h2 className="section-title text-center"> Admission Open </h2>
                        </div>
                        <div className="col-12 admission-content">
                            <p className="admission-subheading">Begin your journey to excellence. Join our community of learners
                                and achievers with programs designed to shape future leaders.</p>
                            <a href="./Admission-page/Admission-page.html" className="btn admission-btn">Apply Now <i className="ri-arrow-right-line ms-2" /></a>
                            <div className="admission-features row mt-5">
                                <div className="col-md-4 feature-item">
                                    <div className="feature-icon">
                                        <i className="ri-graduation-cap-fill" />
                                    </div>
                                    <span>World-Class Education</span>
                                </div>
                                <div className="col-md-4 feature-item">
                                    <div className="feature-icon">
                                        <i className="ri-user-star-fill" />
                                    </div>
                                    <span>Expert Faculty</span>
                                </div>
                                <div className="col-md-4 feature-item">
                                    <div className="feature-icon">
                                        <i className="ri-briefcase-4-fill" />
                                    </div>
                                    <span>Career Opportunities</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
};

export default Home;