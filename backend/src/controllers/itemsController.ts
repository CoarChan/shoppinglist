import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import { ShoppingItemModel } from "../models/ShoppingItem.js";

export async function getItems(_req: Request, res: Response): Promise<void> {
  try {
    const items = await ShoppingItemModel.find().sort({ createdAt: -1 });

    res.json(items);
  } catch {
    res.status(500).json({ message: "Failed to fetch shopping items." });
  }
}

export async function createItem(req: Request, res: Response): Promise<void> {
  try {
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Name is required." });
      return;
    }

    const item = await ShoppingItemModel.create({
      name: name.trim(),
      bought: false,
    });

    res.status(201).json(item);
  } catch {
    res.status(500).json({ message: "Failed to create shopping item." });
  }
}

export async function updateItem(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { bought } = req.body;

    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid item id." });
      return;
    }

    if (typeof bought !== "boolean") {
      res.status(400).json({ message: "Bought must be a boolean." });
      return;
    }

    const updatedItem = await ShoppingItemModel.findByIdAndUpdate(
      id,
      { bought },
      { returnDocument: 'after' }
    );

    if (!updatedItem) {
      res.status(404).json({ message: "Shopping item not found." });
      return;
    }

    res.json(updatedItem);
  } catch {
    res.status(500).json({ message: "Failed to update shopping item." });
  }
}

export async function deleteItem(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid item id." });
      return;
    }

    const deletedItem = await ShoppingItemModel.findByIdAndDelete(id);

    if (!deletedItem) {
      res.status(404).json({ message: "Shopping item not found." });
      return;
    }

    res.status(204).send();
  } catch {
    res.status(500).json({ message: "Failed to delete shopping item." });
  }
}