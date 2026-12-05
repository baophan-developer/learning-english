import * as yup from "yup";
import { normalizeText } from "../../lib/normalizeText";
import { questionBaseSchema } from "../sharedSchema";
import type { MatchingQuestion } from "../../types";

const pairSchema = yup
    .object({
        id: yup.string().required(),
        left: yup.string().trim().required("Vui lòng nhập vế trái"),
        right: yup.string().trim().required("Vui lòng nhập vế phải"),
    })
    .required();

const pairsSchema = yup
    .array()
    .of(pairSchema)
    .min(2, "Cần ít nhất 2 cặp nối")
    .max(8, "Chỉ được có tối đa 8 cặp nối")
    .required()
    .test("unique-left", "Các vế trái không được trùng nhau", (pairs) => {
        if (!pairs || !pairs.every((pair) => typeof pair?.left === "string")) return true;
        const values = pairs.map((pair) => normalizeText(pair.left));
        return new Set(values).size === values.length;
    })
    .test("unique-right", "Các vế phải không được trùng nhau", (pairs) => {
        if (!pairs || !pairs.every((pair) => typeof pair?.right === "string"))
            return true;
        const values = pairs.map((pair) => normalizeText(pair.right));
        return new Set(values).size === values.length;
    });

export const matchingSchema: yup.ObjectSchema<MatchingQuestion> = yup
    .object({
        ...questionBaseSchema,
        type: yup.mixed<"matching">().oneOf(["matching"]).required(),
        pairs: pairsSchema,
    })
    .required();
