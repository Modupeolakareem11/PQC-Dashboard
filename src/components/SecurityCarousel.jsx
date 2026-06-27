import { useEffect, useState } from "react";


import quantum1 from "../assets/images/quantum1.jpg";
import quantum2 from "../assets/images/quantum2.jpg";
import quantum3 from "../assets/images/quantum3.jpg";
import quantum4 from "../assets/images/quantum4.jpg";

const slides = [
  {
    image: quantum1,
    title: "Quantum Threat Intelligence",
    text: "94 enterprise assets are protected with ML-KEM encryption.",
  },
  {
    image: quantum2,
    title: "Migration Progress",
    text: "68% of enterprise cryptographic assets migrated to PQC.",
  },
  {
    image: quantum3,
    title: "Critical Alert",
    text: "3 legacy RSA systems still require migration.",
  },
  {
    image: quantum4,
    title: "Compliance Status",
    text: "NIST Post-Quantum readiness currently stands at 82%.",
  },
];

 function SecurityCarousel() {

  const [index,setIndex]=useState(0);

  useEffect(()=>{

      const timer=setInterval(()=>{

          setIndex((prev)=>(prev+1)%slides.length);

      },4000);

      return ()=>clearInterval(timer);

  },[]);

  return(

    <section className="panel security-carousel">

    <div className="carousel-image">

        <img
        
  src={slides[index].image}
  alt={slides[index].title}
  className="carousel-img"
  
/>


    </div>

    <div className="intel-card">

        <h2>{slides[index].title}</h2>

        <p>{slides[index].text}</p>

        <div className="carousel-dots">

            {slides.map((_, i) => (

                <span
                    key={i}
                    className={i === index ? "dot active" : "dot"}
                />

            ))}

        </div>

    </div>

</section>


  );

}

export default SecurityCarousel;