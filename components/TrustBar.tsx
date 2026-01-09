import React from 'react';
import styles from './TrustBar.module.css';
import { ShieldCheck, Clock, Award, Star } from 'lucide-react';

const TrustBar: React.FC = () => {
    return (
        <div className={styles.bar}>
            <div className={styles.container}>
                <div className={styles.item}>
                    <div className={styles.googleRating}>
                        <span style={{ display: 'flex', gap: '2px' }}>
                            <Star size={16} fill="#fbbf24" stroke="none" />
                            <Star size={16} fill="#fbbf24" stroke="none" />
                            <Star size={16} fill="#fbbf24" stroke="none" />
                            <Star size={16} fill="#fbbf24" stroke="none" />
                            <Star size={16} fill="#fbbf24" stroke="none" />
                        </span>
                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>4.9/5 on Google Reviews</span>
                    </div>
                </div>

                <div className={styles.item}>
                    <ShieldCheck className={styles.icon} />
                    <span>Verified Drivers</span>
                </div>

                <div className={styles.item}>
                    <Clock className={styles.icon} />
                    <span>On-Time Guarantee</span>
                </div>

                <div className={styles.item}>
                    <Award className={styles.icon} />
                    <span>#1 Drop Taxi Service</span>
                </div>
            </div>
        </div>
    );
};

export default TrustBar;
