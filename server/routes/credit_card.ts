import { Router, type Request, type Response } from "express";
import { CreditCardModel } from "../model/creditCard.ts";
import { requireAuth, currntUser } from "../middleware/requireAuth.ts";
import { idParams } from "../schema/commn.ts";
import { HttpError } from "../utils/utils.ts";
import { createCardSchema, updateCardSchema} from "../schema/creditCard.ts";
import { DEFAULT_LIMIT, MAX_LIMIT, readSearch, toPositiveInt, escapeRegex } from "../utils/page.ts";

export const cardRouter = Router();

cardRouter.use(requireAuth);

cardRouter.get("/", async (req: Request, res: Response) => {
    const limit = Math.min(toPositiveInt(req.query.limit, DEFAULT_LIMIT), MAX_LIMIT);
    const page = toPositiveInt(req.query.page, 1);
   
    const filter = {
        userId: currntUser(req)._id,
        
       
    }

    const cards = await CreditCardModel.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
    res.json(cards);
});


cardRouter.get("/:id", async (req: Request, res: Response) => {
    const { id } = idParams.parse(req.params);
    const card = await CreditCardModel.findOne({ userId: currntUser(req)._id, _id: id });
    if (!card) {
        throw new HttpError(404, "card is not found")
    }
    res.json(card);
});

cardRouter.post("/", async (req: Request, res: Response) => {
    const carObj = createCardSchema.parse(req.body);
    const card = await CreditCardModel.create({ ...carObj, userId: currntUser(req)._id });
    return res.status(201).json(carObj)
});

cardRouter.put("/:id", async (req: Request, res: Response) => {
    const { id } = idParams.parse(req.params);
    const changes = updateCardSchema.parse(req.body);

    const updateCard = await CreditCardModel.findOneAndUpdate(
        { _id: id, userId: currntUser(req)._id },
        changes,
        { returnDocument: "after", runValidators: true }
    )
    if (!updateCard) {
        throw new HttpError(404, "Card is not found")
    }
    return res.status(200).json({ "msg": "card data is updated !", updateCard });
})

cardRouter.delete("/:id", async (req, res) => {
    const { id } = idParams.parse(req.params);
    const deletedCard = await CreditCardModel.findOneAndDelete({ _id: id, userId: currntUser(req)._id });
    if (!deletedCard) {
        throw new HttpError(404, "Card is not found")
    }
    return res.status(200).json({ "msg": "Card deleted !", deletedCard });
})








