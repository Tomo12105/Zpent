import { useState, useEffect } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    IconButton,
    Chip,
    List,
    ListItem,
    Divider,
    Button,
} from '@mui/material';
import { Delete, Add } from '@mui/icons-material';
import { getTransactionsByUser, deleteTransaction } from '../services/api';
import { format } from 'date-fns';

const TransactionList = ({ onAddClick, refreshTrigger }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTransactions();
    }, [refreshTrigger]);

    const loadTransactions = async () => {
        try {
            const data = await getTransactionsByUser(1); // Hardcoded user ID for now
            setTransactions(data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading transactions:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            try {
                await deleteTransaction(id);
                loadTransactions(); // Reload transactions
            } catch (error) {
                console.error('Error deleting transaction:', error);
                alert('Failed to delete transaction');
            }
        }
    };

    if (loading) {
        return (
            <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                    <Typography>Loading transactions...</Typography>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card sx={{ borderRadius: 3, width: '100%',maxWidth:'900px',mx:'auto', boxSizing: 'border-box' }}>
            <CardContent>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' }, // stack on mobile
                        justifyContent: 'space-between',
                        alignItems: { xs: 'stretch', sm: 'center' },
                        mb: 2,
                        gap: 2
                    }}
                >
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Recent Transactions
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={onAddClick}
                        size="small"
                        sx={{ minWidth: '150px', alignSelf: { xs: 'flex-start', sm: 'center' } }}
                    >
                        Add Transaction
                    </Button>
                </Box>


                {transactions.length === 0 ? (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                        <Typography color="text.secondary" gutterBottom>
                            No transactions yet
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Start tracking your expenses and income!
                        </Typography>
                    </Box>
                ) : (
                    <List>
                        {transactions.map((transaction, index) => (
                            <Box key={transaction.id}>
                                {index > 0 && <Divider />}
                                <ListItem
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        py: 2,
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                                        <Box
                                            sx={{
                                                width: 48,
                                                height: 48,
                                                borderRadius: 2,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                bgcolor: transaction.category.color + '20',
                                                fontSize: '24px',
                                            }}
                                        >
                                            {transaction.category.icon}
                                        </Box>

                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                {transaction.description}
                                            </Typography>
                                            <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                                                <Chip
                                                    label={transaction.category.name}
                                                    size="small"
                                                    sx={{
                                                        bgcolor: transaction.category.color + '30',
                                                        color: transaction.category.color,
                                                    }}
                                                />
                                                <Typography variant="caption" color="text.secondary">
                                                    {format(new Date(transaction.date), 'MMM dd, yyyy')}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Box>

                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                fontWeight: 700,
                                                color: transaction.type === 'income' ? 'success.main' : 'error.main',
                                            }}
                                        >
                                            {transaction.type === 'income' ? '+' : '-'}$
                                            {transaction.amount.toLocaleString()}
                                        </Typography>
                                        <IconButton
                                            size="small"
                                            onClick={() => handleDelete(transaction.id)}
                                            sx={{ color: 'error.main' }}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </Box>
                                </ListItem>
                            </Box>
                        ))}
                    </List>
                )}
            </CardContent>
        </Card>
    );
};

export default TransactionList;
