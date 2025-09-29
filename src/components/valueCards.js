import { motion } from 'framer-motion';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBalanceScale, faHandshake, faLightbulb, faUsers } from '@fortawesome/free-solid-svg-icons';

const coreValues = [
    { title: 'Integrity', icon: faBalanceScale, description: 'We are thorough, honest, and accountable in every area of business.' },
    { title: 'Respect', icon: faHandshake, description: 'We respect the right of the individual to have diverse ideas and perspectives.' },
    { title: 'Innovation', icon: faLightbulb, description: 'We evolve ways to serve our customers better.' },
    { title: 'Teamwork', icon: faUsers, description: 'We believe in collaboration to achieve value.' }
];

const FlipCard = ({ title, icon, description }) => {
    const [flipped, setFlipped] = useState(false);

    return (
        <motion.div 
            className="flip-card position-relative" 
            style={{ width: '240px', height: '250px', perspective: '1000px' }}
            onClick={() => setFlipped(!flipped)}
        >
            <motion.div 
                className="flip-card-inner position-absolute w-100 h-100" 
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{ transformStyle: 'preserve-3d', cursor: 'pointer' }}
            >
                {/* Front Side */}
                <motion.div 
                    className="flip-card-front d-flex flex-column align-items-center justify-content-center p-4 border border-secondary-subtle rounded bg-offwhite" 
                    style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden' }}
                >
                    <FontAwesomeIcon icon={icon} className="fa-3x mb-2 orange" />
                    <h2 className="fs-3">{title}</h2>
                </motion.div>
                
                {/* Back Side */}
                <motion.div 
                    className="flip-card-back d-flex align-items-center justify-content-center text-center p-3 border border-secondary-subtle rounded backgroundblue orange" 
                    style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                    <p className="m-0 fs-5">{description}</p>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const CoreValuesSection = () => {
    return (
        <section className="container-fluid bg-light " style={{ maxWidth: '100vw', overflowX: 'hidden' }}>
            <div className="text-start w-100 px-4 py-2">
                <h2 className="fw-bold display-5">Our Core Values</h2>
            <p className="text-start w-75 fs-5">
                We concentrate on what we do best <strong className="orange">Engineering, construction, and technology</strong> by responding to dynamic market changes, through exceptional customer service, treating ourselves and our business in an honest, ethical, and trustworthy manner.
            </p>
            </div>
            <div className="d-flex flex-wrap justify-content-start align-items-start gap-3 text-center px-4 py-2 mb-2">
                {coreValues.map((value, index) => (
                    <FlipCard key={index} {...value} />
                ))}
            </div>
        </section>
    );
};

export default CoreValuesSection;
