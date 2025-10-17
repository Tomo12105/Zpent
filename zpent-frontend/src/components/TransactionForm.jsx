import { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    ToggleButtonGroup,
    ToggleButton,
    Box,
    Chip,
} from '@mui/material';
import { Add, TrendingUp, TrendingDown } from '@mui/icons-material';
import { getCategoriesByType, createTransaction } from '../services/api';

const TransactionForm = ({ open, onClose, onSuccess }) => {
    const [type, setType] = useState('expense');
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        description: '',
        amount: '',
        categoryId: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
    });

    useEffect(() => {
        if (open) {
            loadCategories();
        }
    }, [open, type]);

    const loadCategories = async () => {
        try {
            const data = await getCategoriesByType(type);
            setCategories(data);
        } catch (error) {
            console.error('Error loading categories:', error);
        }
    };

    const handleTypeChange = (event, newType) => {
        if (newType !== null) {
            setType(newType);
            setFormData({ ...formData, categoryId: '' });
        }
    };

    const handleChange = (field) => (event) => {
        setFormData({ ...formData, [field]: event.target.value });
    };

    const handleSubmit = async () => {
        try {
            const selectedCategory = categories.find(c => c.id === formData.categoryId);

            const transaction = {
                description: formData.description,
                amount: parseFloat(formData.amount),
                date: new Date(formData.date + 'T12:00:00').toISOString(),
                categoryId: formData.categoryId, // send just the ID
                type: type,
                notes: formData.notes,
                userId: 1,
            };


            await createTransaction(transaction);

            // Reset form
            setFormData({
                description: '',
                amount: '',
                categoryId: '',
                date: new Date().toISOString().split('T')[0],
                notes: '',
            });

            onSuccess();
            onClose();
        } catch (error) {
            console.error('Error creating transaction:', error);
            alert('Failed to create transaction. Please try again.');
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Add />
                    Add New Transaction
                </Box>
            </DialogTitle>

            <DialogContent>
                <Box sx={{ mt: 2 }}>
                    {/* Type Toggle */}
                    <ToggleButtonGroup
                        value={type}
                        exclusive
                        onChange={handleTypeChange}
                        fullWidth
                        sx={{ mb: 3 }}
                    >
                        <ToggleButton value="expense" color="error">
                            <TrendingDown sx={{ mr: 1 }} />
                            Expense
                        </ToggleButton>
                        <ToggleButton value="income" color="success">
                            <TrendingUp sx={{ mr: 1 }} />
                            Income
                        </ToggleButton>
                    </ToggleButtonGroup>

                    {/* Amount */}
                    <TextField
                        fullWidth
                        label="Amount"
                        type="number"
                        value={formData.amount}
                        onChange={handleChange('amount')}
                        margin="normal"
                        required
                        InputProps={{
                            startAdornment: <Box sx={{ mr: 1 }}>$</Box>,
                        }}
                    />

                    {/* Description */}
                    <TextField
                        fullWidth
                        label="Description"
                        value={formData.description}
                        onChange={handleChange('description')}
                        margin="normal"
                        required
                        placeholder="e.g., Lunch at restaurant"
                    />

                    {/* Category */}
                    <TextField
                        fullWidth
                        select
                        label="Category"
                        value={formData.categoryId}
                        onChange={handleChange('categoryId')}
                        margin="normal"
                        required
                    >
                        {categories.map((category) => (
                            <MenuItem key={category.id} value={category.id}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <span>{category.icon}</span>
                                    <span>{category.name}</span>
                                </Box>
                            </MenuItem>
                        ))}
                    </TextField>

                    {/* Date */}
                    <TextField
                        fullWidth
                        label="Date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange('date')}
                        margin="normal"
                        required
                        InputLabelProps={{
                            shrink: true,
                        }}
                    />

                    {/* Notes */}
                    <TextField
                        fullWidth
                        label="Notes (Optional)"
                        value={formData.notes}
                        onChange={handleChange('notes')}
                        margin="normal"
                        multiline
                        rows={2}
                        placeholder="Add any additional details..."
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
                <Button onClick={onClose} variant="outlined">
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    disabled={!formData.amount || !formData.description || !formData.categoryId}
                >
                    Add Transaction
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default TransactionForm;
