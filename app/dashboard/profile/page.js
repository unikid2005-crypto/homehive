import { FaFacebook } from "react-icons/fa6";
import { FaCarCrash } from "react-icons/fa";
import { Button, CircularProgress, TextField, } from "@mui/material";



export default function profile() {
    return (
        <main> 
           <div className="flex flex-col gap-3 items-center justify-center">
             <FaFacebook className="text-4xl text-blue-500"/>
             <FaCarCrash className=" text-7xl text-red-500"/> 
             <Button variant="contained">  Sign up</Button>
             <TextField label="Email" variant="outlined" />
             <CircularProgress/>
           </div>

        
        </main>
    );
}