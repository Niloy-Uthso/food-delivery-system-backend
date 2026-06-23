import dotenv from 'dotenv' 
import app from './app.js'
import { connectDB } from './src/config/db.js';
 dotenv.config();

const port = process.env.PORT


const bootStrap = async()=>{
    try{
          await connectDB()
         app.listen(port, () => {
  console.log(`Food Delivery app listening on port ${port}`)
})
    }catch(e){
           console.log(e)
    }
}

bootStrap()
