import { Request, Response } from 'express';
import User from '../models/user.models';

export const showUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const users = await User.find();
        res.render('user-details', { users });
    } catch (error) {
        console.error('Error retrieving users:', error);
        res.status(500).send('Error retrieving users');
    }
};

export const showAddUserForm = async (req: Request, res: Response): Promise<void> => {
    try {
        const users = await User.find();
        res.render('addUser', { users });
    } catch (error) {
        res.status(500).send('Error loading form');
    }
};

export const addUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email } = req.body;
        const existingUser = await User.findOne({ email });
        
        if (existingUser) {
            res.status(400).json({ error: 'User with this email already exists' });
            return;
        }
        
        const newUser = new User({ name, email });
        await newUser.save();
        res.status(200).json({ success: 'User added successfully' });
    } catch (error) {
        console.error('Error adding user:', error);
        res.status(500).json({ error: 'Error adding user' });
    }
};

export const showedit = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            res.status(404).send('User not found');
            return;
        }
        res.render('edit-user', { user });
    } catch (error) {
        console.error('Error finding user:', error);
        res.status(500).send('Error loading edit form');
    }
};

export const updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        const updatedUser = await User.findByIdAndUpdate(id, { name, email }, { new: true });
        
        if (!updatedUser) {
            res.status(404).send('User not found');
            return;
        }
        res.redirect('/users');
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).send('Error updating user');
    }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        
        if (!deletedUser) {
            res.status(404).send('User not found');
            return;
        }
        
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).send('Error deleting user');
    }
};

export const deleteUserPost = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        
        if (!deletedUser) {
            res.status(404).send('User not found');
            return;
        }
        
        res.redirect('/users');
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).send('Error deleting user');
    }
};
