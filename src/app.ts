import express, { Express, Request, Response } from 'express';
import userRoutes from './routes/userRoutes';
import path from 'path';

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

app.use('/users', userRoutes);

app.get('/', (req: Request, res: Response) => {
    res.redirect('/users');
});

export default app;
