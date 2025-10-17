import { useState, useEffect } from 'react';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';

function App() {
    const [isOnboarded, setIsOnboarded] = useState(false);

    useEffect(() => {
        const onboardingComplete = localStorage.getItem('onboardingComplete');
        setIsOnboarded(onboardingComplete === 'true');
    }, []);

    const handleOnboardingComplete = () => {
        setIsOnboarded(true);
    };

    return isOnboarded ? (
        <Dashboard />
    ) : (
        <Onboarding onComplete={handleOnboardingComplete} />
    );
}

export default App;
