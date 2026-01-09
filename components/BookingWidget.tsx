'use client';

import React, { useState } from 'react';
import styles from './BookingWidget.module.css';
import Button from './Button';
import { MapPin, Phone } from 'lucide-react';

const BookingWidget: React.FC = () => {
    const [pickup, setPickup] = useState('');
    const [drop, setDrop] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState<string>('');

    const handleBook = () => {
        setError('');

        const pickupValue = pickup.trim();
        const dropValue = drop.trim();
        const phoneValue = phone.trim();
        const phoneDigits = phoneValue.replace(/\D/g, '');

        if (!pickupValue || !dropValue || !phoneValue) {
            setError('Please enter pickup, drop, and mobile number.');
            return;
        }

        if (phoneDigits.length < 10) {
            setError('Please enter a valid mobile number.');
            return;
        }

        const message = `Hello, I would like to book a cab.\nFrom: ${pickup}\nTo: ${drop}\nPhone: ${phone}`;
        const url = `https://wa.me/919500889142?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    const isReady =
        Boolean(pickup.trim()) && Boolean(drop.trim()) && Boolean(phone.trim()) && phone.replace(/\D/g, '').length >= 10;

    return (
        <div className={styles.widget}>
            <div className={styles.header}>
                <h3 className={styles.headerTitle}>Book Your One-Way Cab</h3>
                <p className={styles.headerSubtitle}>Get instant fare estimate via WhatsApp</p>
            </div>

            <div className={styles.row}>
                <div className={styles.field}>
                    <label className={styles.label}>Pickup City</label>
                    <div className={styles.inputGroup}>
                        <MapPin size={18} className={styles.icon} />
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="e.g. Salem"
                            value={pickup}
                            onChange={(e) => {
                                setError('');
                                setPickup(e.target.value);
                            }}
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Drop City</label>
                    <div className={styles.inputGroup}>
                        <MapPin size={18} className={styles.icon} />
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="e.g. Chennai"
                            value={drop}
                            onChange={(e) => {
                                setError('');
                                setDrop(e.target.value);
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.field}>
                <label className={styles.label}>Mobile Number</label>
                <div className={styles.inputGroup}>
                    <Phone size={18} className={styles.icon} />
                    <input
                        type="tel"
                        className={styles.input}
                        placeholder="+91 9876543210"
                        value={phone}
                        onChange={(e) => {
                            setError('');
                            setPhone(e.target.value);
                        }}
                    />
                </div>
            </div>

            <div className={styles.submitButton}>
                <Button
                    onClick={handleBook}
                    size="lg"
                    style={{ width: '100%', height: '56px', fontSize: '1.1rem' }}
                    disabled={!isReady}
                >
                    Get Instant Quote →
                </Button>
                {error ? (
                    <p className={styles.errorText} role="alert" aria-live="polite">
                        {error}
                    </p>
                ) : (
                    <p className={styles.helperText}>We’ll open WhatsApp with your trip details.</p>
                )}
            </div>
        </div>
    );
};

export default BookingWidget;
