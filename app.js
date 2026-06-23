
import express from "express"
 import cors from "cors";
import { userRouter } from "./src/modules/user/user.router.js";
import { adminRouter } from "./src/modules/admin/admin.router.js";

 const app = express()


app.use(cors())
app.use(express.json());


app.use("/api/v1/users", userRouter);
app.use("/api/v1/admin", adminRouter);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

export default app