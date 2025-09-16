'use client';
import { useState, useEffect } from 'react';
import StickyHeader from './StickyHeader';
import NavAr from './ar/NavAr.jsx';
export default function ClientLayoutWrapper() {
    const [isAr, setIsAr] = useState(false);
    useEffect(() => {
        const url = window.location.href;
        if (url.includes("ar")) {
            setIsAr(true);
        }
    }, []);
    return (
        <div>
            <>
                {isAr ? <NavAr/> : <StickyHeader />}
            </>
        </div>
    )
}
