import { sign, Secret } from "jsonwebtoken"

export const accessToken = (payload: object, secret: Secret) => {
    return sign({ payload }, secret, { expiresIn: "1w" })
}