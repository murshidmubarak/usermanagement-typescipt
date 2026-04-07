import express from 'express';
import {
    showUsers,
    showAddUserForm,
    addUser,
    showedit,
    updateUser,
    deleteUser,
    deleteUserPost
} from '../controllers/user.controllers';

const router = express.Router();

router.get('/', showUsers);
router.get('/add', showAddUserForm);
router.post('/add', addUser);
router.get('/:id/edit', showedit);
router.post('/:id/edit', updateUser);
router.delete('/:id', deleteUser);
router.post('/:id/delete', deleteUserPost);

export default router;
