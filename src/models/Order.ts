import { model, Schema } from 'mongoose';
import { Types } from "mongoose"

const orderSchema = new Schema(
    {
        userId: { type: Types.ObjectId, ref:"User", required: [true, 'User-Id is required'] },
        products: [{
            productId: { type: Schema.Types.ObjectId, ref: "Product", required: [true, 'Product is required'] },
            quantity: { type: Number, required: [true, 'Quantity is required'], min: 1}
        }]
    },
    {
        timestamps: true
    }
);

export default model('Order', orderSchema);