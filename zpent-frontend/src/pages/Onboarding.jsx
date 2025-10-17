import { useState } from 'react';
import {
    Box,
    Stepper,
    Step,
    StepLabel,
    Button,
    Typography,
    Container,
    Paper,
    TextField,
    MenuItem,
    Slide,
} from '@mui/material';
import { CheckCircle } from '@mui/icons-material';

const steps = ['Personal Info', 'Financial Background', 'Goals'];

const Onboarding = ({ onComplete }) => {
    const [activeStep, setActiveStep] = useState(0);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        monthlyIncome: '',
        currentSavings: '',
        job: '',
        managementStyle: '',
        financialGoal: '',
        retirementAge: '',
    });

    const handleNext = () => {
        if (activeStep === steps.length - 1) {
            // Save onboarding data and redirect to dashboard
            localStorage.setItem('onboardingComplete', 'true');
            localStorage.setItem('userData', JSON.stringify(formData));
            onComplete();
        } else {
            setActiveStep((prevStep) => prevStep + 1);
        }
    };

    const handleBack = () => {
        setActiveStep((prevStep) => prevStep - 1);
    };

    const handleChange = (field) => (event) => {
        setFormData({ ...formData, [field]: event.target.value });
    };

    const getStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <Slide direction="left" in={true} mountOnEnter unmountOnExit>
                        <Box>
                            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                                Let's get to know you!
                            </Typography>
                            <TextField
                                fullWidth
                                label="First Name"
                                value={formData.firstName}
                                onChange={handleChange('firstName')}
                                margin="normal"
                                required
                            />
                            <TextField
                                fullWidth
                                label="Last Name"
                                value={formData.lastName}
                                onChange={handleChange('lastName')}
                                margin="normal"
                                required
                            />
                            <TextField
                                fullWidth
                                label="Email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange('email')}
                                margin="normal"
                                required
                            />
                        </Box>
                    </Slide>
                );
            case 1:
                return (
                    <Slide direction="left" in={true} mountOnEnter unmountOnExit>
                        <Box>
                            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                                Tell us about your finances 💰
                            </Typography>
                            <TextField
                                fullWidth
                                label="Monthly Income ($)"
                                type="number"
                                value={formData.monthlyIncome}
                                onChange={handleChange('monthlyIncome')}
                                margin="normal"
                                required
                            />
                            <TextField
                                fullWidth
                                label="Current Savings ($)"
                                type="number"
                                value={formData.currentSavings}
                                onChange={handleChange('currentSavings')}
                                margin="normal"
                            />
                            <TextField
                                fullWidth
                                label="Job/Occupation"
                                value={formData.job}
                                onChange={handleChange('job')}
                                margin="normal"
                            />
                            <TextField
                                fullWidth
                                select
                                label="How do you currently manage your money?"
                                value={formData.managementStyle}
                                onChange={handleChange('managementStyle')}
                                margin="normal"
                                required
                            >
                                <MenuItem value="spreadsheet">Spreadsheets</MenuItem>
                                <MenuItem value="app">Other apps</MenuItem>
                                <MenuItem value="manual">Pen and paper</MenuItem>
                                <MenuItem value="none">I don't track it</MenuItem>
                            </TextField>
                        </Box>
                    </Slide>
                );
            case 2:
                return (
                    <Slide direction="left" in={true} mountOnEnter unmountOnExit>
                        <Box>
                            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                                What are your financial goals? 🎯
                            </Typography>
                            <TextField
                                fullWidth
                                select
                                label="Primary Financial Goal"
                                value={formData.financialGoal}
                                onChange={handleChange('financialGoal')}
                                margin="normal"
                                required
                            >
                                <MenuItem value="save">Build emergency savings</MenuItem>
                                <MenuItem value="invest">Start investing</MenuItem>
                                <MenuItem value="debt">Pay off debt</MenuItem>
                                <MenuItem value="retire">Early retirement</MenuItem>
                                <MenuItem value="freedom">Financial freedom</MenuItem>
                            </TextField>
                            <TextField
                                fullWidth
                                label="Desired Retirement Age"
                                type="number"
                                value={formData.retirementAge}
                                onChange={handleChange('retirementAge')}
                                margin="normal"
                                helperText="What age do you want to retire?"
                            />
                        </Box>
                    </Slide>
                );
            default:
                return 'Unknown step';
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 8, mb: 8 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <img
                        src="/zpent-logo.png"
                        alt="Zpent Logo"
                        style={{ width: '80px', marginBottom: '16px' }}
                    />
                    <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        Welcome to Zpent
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                        Let's set up your personalized finance journey
                    </Typography>
                </Box>

                <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                    {steps.map((label) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>

                <Box sx={{ minHeight: '300px' }}>
                    {getStepContent(activeStep)}
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                    <Button
                        disabled={activeStep === 0}
                        onClick={handleBack}
                        variant="outlined"
                    >
                        Back
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleNext}
                        endIcon={activeStep === steps.length - 1 ? <CheckCircle /> : null}
                    >
                        {activeStep === steps.length - 1 ? 'Complete' : 'Next'}
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default Onboarding;
