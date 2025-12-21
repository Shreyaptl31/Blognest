import React, { useEffect } from 'react';
import '../Components/Bloginfocard';
import AOS from 'aos';

const BlogIntroCard = () => {

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    return (
        <div className="blog-intro-card" data-aos={"fade-up"}>
            {/* videos  */}
            <video autoPlay muted loop playsInline className="bg-video">
                <source src="./public\Video\vecteezy_dual-tone-multiple-wiggling-glowing-lines-modern-design-loop_60747024.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div className="glass-overlay">
                <h2>Blognest</h2>
                <p>
                    Share your voice with the world. Whether you're a storyteller, a techie, or a curious mind —
                    Blognest gives you the space to write, connect, and grow.
                </p>
                <div className="card-buttons">
                    <a href="/write" className="write-btn" data-aos={"zoom-in-left"}>✍️ Start Writing</a>
                    <a href="/blog" className="blog-btn" data-aos={"zoom-in-left"}>📚 Explore Blogs</a>
                </div>
            </div>
        </div>
    );
};

export default BlogIntroCard;