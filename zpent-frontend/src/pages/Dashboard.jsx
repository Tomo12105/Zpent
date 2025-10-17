import { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Grid,
    Paper,
    Typography,
    Card,
    CardContent,
    Avatar,
    AppBar,
    Toolbar,
    IconButton,
    Chip,
} from '@mui/material';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import {
    TrendingUp,
    AccountBalance,
    ShowChart,
    Settings,
    Notifications,
} from '@mui/icons-material';

const Dashboard = () => {
    const [userData, setUserData] = useState(null);
    const [netWorth, setNetWorth] = useState(0);
    const [yearsToRetirement, setYearsToRetirement] = useState(0);
    const [transactionFormOpen, setTransactionFormOpen] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    useEffect(() => {
        // Load user data from localStorage
        const data = JSON.parse(localStorage.getItem('userData') || '{}');
        setUserData(data);

        // Calculate net worth (simplified)
        const worth = parseFloat(data.currentSavings || 0);
        setNetWorth(worth);

        // Simple retirement calculation
        const income = parseFloat(data.monthlyIncome || 0);
        const yearsTo5M = worth > 0 && income > 0 ?
            Math.ceil((5000000 - worth) / (income * 12 * 0.2)) : 100;
        setYearsToRetirement(yearsTo5M);
    }, []);

    const getMotivationalMessage = () => {
        if (yearsToRetirement <= 20) {
            return `Good job! You'll be able to retire in ${yearsToRetirement} years! 🎉`;
        } else if (yearsToRetirement <= 40) {
            return `You're doing okay! Keep building wealth consistently. 💪`;
        } else {
            return `You could do better! Let's optimize your finances together. 📈`;
        }
    };

    return (
        <Box sx={{ flexGrow: 1, bgcolor: 'background.default', minHeight: '100vh' }}>
            <AppBar position="static" color="primary">
                <Toolbar>
                    <img
                        src="/zpent-logo.png"
                        alt="Zpent"
                        style={{ width: '40px', marginRight: '12px' }}
                    />
                    <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
                        Zpent
                    </Typography>
                    <IconButton color="inherit">
                        <Notifications />
                    </IconButton>
                    <IconButton color="inherit">
                        <Settings />
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
                <Grid container spacing={3}>
                    {/* Welcome Card */}
                    <Grid item xs={12}>
                        <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'primary.main', color: 'white' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ width: 60, height: 60, bgcolor: 'secondary.main' }}>
                                    {userData?.firstName?.charAt(0) || 'U'}
                                </Avatar>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                        Welcome back, {userData?.firstName || 'User'}!
                                    </Typography>
                                    <Typography variant="body1" sx={{ opacity: 0.9, mt: 1 }}>
                                        {getMotivationalMessage()}
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Net Worth Card */}
                    <Grid item xs={12} md={4}>
                        <Card sx={{ borderRadius: 3, height: '100%' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <AccountBalance sx={{ color: 'primary.main', mr: 1 }} />
                                    <Typography variant="h6" color="text.secondary">
                                        Net Worth
                                    </Typography>
                                </Box>
                                <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                    ${netWorth.toLocaleString()}
                                </Typography>
                                <Chip
                                    label="+5.2% this month"
                                    color="success"
                                    size="small"
                                    sx={{ mt: 2 }}
                                />
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Monthly Income Card */}
                    <Grid item xs={12} md={4}>
                        <Card sx={{ borderRadius: 3, height: '100%' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <TrendingUp sx={{ color: 'success.main', mr: 1 }} />
                                    <Typography variant="h6" color="text.secondary">
                                        Monthly Income
                                    </Typography>
                                </Box>
                                <Typography variant="h3" sx={{ fontWeight: 700, color: 'success.main' }}>
                                    ${parseFloat(userData?.monthlyIncome || 0).toLocaleString()}
                                </Typography>
                                <Chip
                                    label="Active"
                                    color="success"
                                    size="small"
                                    sx={{ mt: 2 }}
                                />
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Retirement Goal Card */}
                    <Grid item xs={12} md={4}>
                        <Card sx={{ borderRadius: 3, height: '100%' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <ShowChart sx={{ color: 'secondary.main', mr: 1 }} />
                                    <Typography variant="h6" color="text.secondary">
                                        Years to $5M
                                    </Typography>
                                </Box>
                                <Typography variant="h3" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                                    {yearsToRetirement}
                                </Typography>
                                <Chip
                                    label={userData?.financialGoal || 'Freedom'}
                                    color="secondary"
                                    size="small"
                                    sx={{ mt: 2 }}
                                />
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Transactions Section - Full Width and Clean */}
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                width: '100%'
                            }}
                        >
                            <TransactionList
                                onAddClick={() => setTransactionFormOpen(true)}
                                refreshTrigger={refreshTrigger}
                            />
                        </Box>
                    </Grid>
                    <TransactionForm
                        open={transactionFormOpen}
                        onClose={() => setTransactionFormOpen(false)}
                        onSuccess={() => setRefreshTrigger(prev => prev + 1)}
                    />

                </Grid>
            </Container>

            {/* Transaction Form Dialog */}
            <TransactionForm
                open={transactionFormOpen}
                onClose={() => setTransactionFormOpen(false)}
                onSuccess={() => setRefreshTrigger(prev => prev + 1)}
            />
        </Box>
    );
};

export default Dashboard;
