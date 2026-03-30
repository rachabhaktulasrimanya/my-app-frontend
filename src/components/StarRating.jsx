import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";

export default function StarRating({ rating }) {

 if(!rating){
   return <span style={{color:"#777"}}>No rating</span>
 }
   

 const fullStars = Math.floor(rating || 0);
 const emptyStars = 5 - fullStars;

 return (

  <div style={{display:"flex",alignItems:"center"}}>

   {[...Array(fullStars)].map((_,i)=>(
     <StarIcon key={i} style={{color:"#f59e0b"}}/>
   ))}

   {[...Array(emptyStars)].map((_,i)=>(
     <StarBorderIcon key={i} style={{color:"#f59e0b"}}/>
   ))}

   <span style={{marginLeft:"6px",fontWeight:"600"}}>
     {rating?.toFixed(1)}
   </span>

  </div>

 );

}