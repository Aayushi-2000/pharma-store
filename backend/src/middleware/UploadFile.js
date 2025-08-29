import multer from "multer";
import path from 'path';
import{v4 as uuidv4} from 'uuid';

const dirname =path.resolve()

const storage = multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,dirname+"/src/resources/uploads/medicines")
    },
    filename:(req,file,callback)=>{
        console.log(file.originalname)
        var id=uuidv4();
        // var date= new Date().toString();
        callback(null,id+new Date().getTime()+path.extname(file.originalname))
    }
})
  export const uploadFile= multer({storage:storage}).single('file')