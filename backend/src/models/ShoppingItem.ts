import { InferSchemaType, model, Schema } from "mongoose";

const shoppingItemSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    bought: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  }
);

export type ShoppingItem = InferSchemaType<typeof shoppingItemSchema>;

export const ShoppingItemModel = model("ShoppingItem", shoppingItemSchema);