import cors from 'cors';
import express from 'express';
import cookieParser from 'cookie-parser'
import { categoryRouter, orderRouter, productRouter, userRouter } from '#routers';
import { errorHandler, notFoundHandler } from '#middleware';
import  { connectDB } from '#db';
console.log('categoryRouter:', categoryRouter);

const app = express();

app.use(express.json());
app.use('/categories', categoryRouter);
app.use('/orders', orderRouter);
app.use('/products', productRouter);
app.use('/users', userRouter);

app.use('*splat', notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 5100
connectDB().then(() => {
app.listen(PORT, () => {
  console.log(`Auth Server listening on port ${PORT}`);
});
});